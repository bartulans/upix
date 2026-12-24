<?php
/**
 * upix contact form endpoint. Deployed as public_html/api/contact.php (PHP 8.0+, no dependencies).
 * Settings and secrets live outside the web root, in private/contact.config.php
 * (see contact.config.example.php).
 */
declare(strict_types=1);

// The only address this script can ever send to.
const RECIPIENT = 'hello@upix.rs';

const MAX_BODY = 20480;          // bytes per request
const MIN_ELAPSED = 3000;        // ms between showing the form and sending it
const IP_PER_HOUR = 5;           // messages from one visitor per hour
const ALL_PER_DAY = 40;          // messages from everyone per day
const FAILS_PER_HOUR = 10;       // failed deliveries from one visitor per hour
const TIMEOUT = 10;              // seconds, SMTP
const TYPES = ['a new website', 'a brand identity', 'UI/UX for a digital product', 'graphic design', 'website maintenance', 'something else'];
const BUDGETS = ['', 'Up to $3,000', '$3,000 – $5,000', '$5,000 – $10,000', '$10,000 – $25,000', '$25,000 – $50,000', '$50,000+', 'Not sure yet'];
const TIMELINES = ['', 'as soon as possible', 'in the next 1–3 months', 'later this year', 'whenever suits you'];

// Never show PHP errors or internal detail to the visitor.
ini_set('display_errors', '0');
set_error_handler(static fn () => true);
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');

try {
    handle();
} catch (Throwable $e) {
    note('unexpected ' . get_class($e) . ' on line ' . $e->getLine());
    fail(502, 'send');
}

function handle(): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        header('Allow: POST');
        fail(405, 'method');
    }
    $config = loadConfig();

    // Cross-site posts are refused.
    $origin = $_SERVER['HTTP_ORIGIN'] ?? null;
    if (($origin !== null && !in_array($origin, $config['allowed_origins'], true))
        || ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') === 'cross-site') {
        fail(403, 'origin');
    }

    if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > MAX_BODY
        || strlen((string) file_get_contents('php://input', false, null, 0, MAX_BODY + 1)) > MAX_BODY
        || strlen(http_build_query($_POST, '', '&', PHP_QUERY_RFC3986)) > MAX_BODY * 3) {
        fail(413, 'too_large');
    }

    // Spam traps: pretend it worked and send nothing.
    if (($_POST['website'] ?? '') !== '') {
        succeed();
    }
    $elapsed = $_POST['elapsed'] ?? null;
    if ($elapsed === null && !wantsJson()) {
        // A visitor without JavaScript cannot send "elapsed". Do not tell them it was sent.
        fail(422, 'validation', ['elapsed']);
    }
    if (!is_numeric($elapsed) || (float) $elapsed < MIN_ELAPSED) {
        succeed();
    }

    $data = validate();
    [$key, $stamp] = reserveSlot($config);
    try {
        deliver($config, $data);
    } catch (Throwable $e) {
        // RuntimeException messages are our own short reasons, without personal data.
        note($e instanceof RuntimeException ? $e->getMessage() : 'delivery error on line ' . $e->getLine());
        markFailed($config, $key, $stamp);
        fail(502, 'send');
    }
    succeed();
}

/* ---------- replies ---------- */

function wantsJson(): bool
{
    return stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;
}

function succeed(): void
{
    reply(200, ['ok' => true]);
}

function fail(int $status, string $error, array $fields = []): void
{
    reply($status, ['ok' => false, 'error' => $error] + ($fields ? ['fields' => $fields] : []));
}

function reply(int $status, array $body): void
{
    http_response_code($status);
    if (wantsJson()) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($body);
        exit;
    }
    header('Content-Type: text/html; charset=utf-8');
    $text = $body['ok'] ? 'Your message has been sent.' : 'Your message hasn’t been sent. Please email <a href="mailto:hello@upix.rs">hello@upix.rs</a>.';
    echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        . "<title>upix</title></head><body><p>$text</p><p><a href=\"/\">Back to upix</a></p></body></html>";
    exit;
}

function note(string $reason): void
{
    error_log('upix contact: ' . $reason);
}

/* ---------- configuration ---------- */

function loadConfig(): array
{
    $file = dirname(__DIR__, 2) . '/private/contact.config.php';
    $c = null;
    if (is_file($file) && is_readable($file)) {
        ob_start();
        try {
            $c = require $file;
        } catch (Throwable $e) {
            $c = null;
        }
        ob_end_clean();
    }
    $bad = static function (string $why): void {
        note('config: ' . $why);
        fail(503, 'config');
    };
    $real = static fn ($v) => is_string($v) && $v !== '' && stripos($v, 'CHANGE_ME') === false;

    if (!is_array($c)) {
        $bad('file missing or invalid');
    }
    if (!in_array($c['transport'] ?? null, ['smtp', 'mail', 'dry-run'], true)) {
        $bad('transport');
    }
    if (!$real($c['secret'] ?? null) || strlen($c['secret']) < 32) {
        $bad('secret');
    }
    if (!is_string($c['from'] ?? null) || !preg_match('/^[A-Za-z0-9._+-]+@upix\.rs\z/', $c['from'])) {
        $bad('from');
    }
    if (empty($c['allowed_origins']) || !is_array($c['allowed_origins'])) {
        $bad('allowed_origins');
    }
    if ($c['transport'] === 'smtp') {
        $s = $c['smtp'] ?? null;
        if (!is_array($s) || !$real($s['host'] ?? null) || !is_int($s['port'] ?? null)
            || !in_array($s['encryption'] ?? null, ['ssl', 'tls'], true)
            || !$real($s['username'] ?? null) || !$real($s['password'] ?? null)) {
            $bad('smtp settings');
        }
    }
    $c['storage'] = $c['storage'] ?? dirname(__DIR__, 2) . '/private/contact-rate';
    if (!is_dir($c['storage'])) {
        mkdir($c['storage'], 0700, true);
    }
    if (!is_dir($c['storage']) || !is_writable($c['storage'])) {
        $bad('storage not writable');
    }
    return $c;
}

/* ---------- validation ---------- */

function length(string $s): int
{
    return (int) preg_match_all('/./us', $s);
}

/** A field as a clean string, or null if it is an array, invalid UTF-8 or has forbidden characters. */
function field(string $name, bool $multiline = false): ?string
{
    $v = $_POST[$name] ?? '';
    if (!is_string($v) || preg_match('//u', $v) !== 1) {
        return null;
    }
    if ($multiline) {
        $v = str_replace(["\r\n", "\r"], "\n", $v);
        return trim((string) preg_replace('/[^\P{Cc}\n\t]/u', '', $v));
    }
    return preg_match('/[\p{Cc}\x{2028}\x{2029}]/u', $v) ? null : trim($v);
}

function validate(): array
{
    $d = [];
    foreach (['name', 'company', 'type', 'message', 'budget', 'timeline', 'email'] as $f) {
        $d[$f] = field($f, $f === 'message');
    }
    $ok = [
        'name' => static fn (string $v) => length($v) >= 2 && length($v) <= 100,
        'company' => static fn (string $v) => length($v) <= 120,
        'type' => static fn (string $v) => in_array($v, TYPES, true),
        'message' => static fn (string $v) => length($v) <= 5000,
        'budget' => static fn (string $v) => in_array($v, BUDGETS, true),
        'timeline' => static fn (string $v) => in_array($v, TIMELINES, true),
        // the extra pattern keeps anything that could confuse a mail header out of the address
        'email' => static fn (string $v) => strlen($v) <= 254 && filter_var($v, FILTER_VALIDATE_EMAIL) !== false
            && !preg_match('/[\s<>()\[\]",;:\\\\]/', $v),
    ];
    $bad = [];
    foreach ($ok as $f => $test) {
        if ($d[$f] === null || !$test($d[$f])) {
            $bad[] = $f;
        }
    }
    if ($bad) {
        fail(422, 'validation', $bad);
    }
    return $d;
}

/* ---------- rate limit ---------- */

/** Opens the log with an exclusive lock, lets $change edit the entries, saves them. */
function withLog(array $config, callable $change)
{
    $h = fopen($config['storage'] . '/rate.json', 'c+');
    if (!$h || !flock($h, LOCK_EX)) {
        note('config: rate log not writable');
        fail(503, 'config');
    }
    $log = json_decode((string) stream_get_contents($h), true);
    $now = time();
    // entries are [time, visitor key, 1 = sent or sending / 0 = failed]; drop anything older than a day
    $log = array_values(array_filter(is_array($log) ? $log : [], static fn ($e) => $e[0] > $now - 86400));
    $result = $change($log, $now);
    $json = json_encode($log);
    if (!ftruncate($h, 0) || !rewind($h) || fwrite($h, $json) !== strlen($json) || !fflush($h)) {
        note('config: rate log not writable');
        fail(503, 'config');
    }
    flock($h, LOCK_UN);
    fclose($h);
    return $result;
}

function visitorIp(array $config): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    $cf = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? '';
    if (($config['behind_cloudflare'] ?? false) === true && filter_var($cf, FILTER_VALIDATE_IP)) {
        $ip = $cf;
    }
    // one IPv6 connection owns a whole /64 block, so count the block
    $packed = inet_pton($ip);
    return $packed !== false && strlen($packed) === 16 ? bin2hex(substr($packed, 0, 8)) : $ip;
}

/** Counts this message before sending it, or answers 429. Returns what is needed to mark it failed. */
function reserveSlot(array $config): array
{
    $key = hash_hmac('sha256', visitorIp($config), $config['secret']);
    [$wait, $stamp] = withLog($config, static function (array &$log, int $now) use ($key) {
        $sent = $mine = $fails = [];
        foreach ($log as [$t, $k, $ok]) {
            if ($ok) {
                $sent[] = $t;
            }
            if ($k === $key && $t > $now - 3600) {
                if ($ok) {
                    $mine[] = $t;
                } else {
                    $fails[] = $t;
                }
            }
        }
        $wait = 0;
        foreach ([[$mine, IP_PER_HOUR, 3600], [$fails, FAILS_PER_HOUR, 3600], [$sent, ALL_PER_DAY, 86400]] as [$times, $max, $window]) {
            if (count($times) >= $max) {
                sort($times);
                $wait = max($wait, $times[count($times) - $max] + $window - $now);
            }
        }
        if (!$wait) {
            $log[] = [$now, $key, 1];
        }
        return [$wait, $now];
    });
    if ($wait) {
        header('Retry-After: ' . $wait);
        fail(429, 'rate');
    }
    return [$key, $stamp];
}

/** A failed delivery does not use up the visitor's allowance; it counts towards the looser failure limit. */
function markFailed(array $config, string $key, int $stamp): void
{
    withLog($config, static function (array &$log) use ($key, $stamp) {
        foreach ($log as &$e) {
            if ($e === [$stamp, $key, 1]) {
                $e[2] = 0;
                break;
            }
        }
    });
}

/* ---------- message ---------- */

/** RFC 2047 encoded words, split between characters and folded. Safe for any text in a header. */
function encodeHeader(string $text): string
{
    preg_match_all('/./us', $text, $m);
    $words = [];
    $chunk = '';
    foreach ($m[0] as $char) {
        if (strlen($chunk . $char) > 39) {
            $words[] = $chunk;
            $chunk = '';
        }
        $chunk .= $char;
    }
    $words[] = $chunk;
    return implode("\r\n ", array_map(static fn ($w) => '=?UTF-8?B?' . base64_encode($w) . '?=', $words));
}

/** The same sentences as compose() in src/main.js. */
function messageText(array $d): string
{
    $money = $d['budget'] === '' ? '' : ($d['budget'] === 'Not sure yet' ? 'I haven’t set a budget yet.' : 'My budget is ' . lcfirst($d['budget']) . '.');
    $start = $d['timeline'] === '' ? '' : "I’d like to start {$d['timeline']}.";
    $parts = [
        "Hi upix, I’m {$d['name']}" . ($d['company'] === '' ? '' : " from {$d['company']}") . '.',
        "I’m looking for {$d['type']}.",
        $d['message'],
        implode(' ', array_filter([$money, $start], 'strlen')),
        "You can reach me at {$d['email']}.",
    ];
    return implode("\n\n", array_filter($parts, 'strlen')) . "\n\n--\nSent from the contact form on upix.rs\n";
}

function deliver(array $config, array $d): void
{
    $subject = encodeHeader("Project enquiry: {$d['type']} ({$d['name']})");
    $headers = [
        'From: "upix website" <' . $config['from'] . '>',
        'Reply-To: ' . encodeHeader($d['name']) . "\r\n <{$d['email']}>",
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: quoted-printable',
    ];
    $body = quoted_printable_encode(str_replace("\n", "\r\n", messageText($d)));

    if ($config['transport'] === 'mail') {
        if (!mail(RECIPIENT, $subject, $body, implode("\r\n", $headers), '-f' . $config['from'])) {
            throw new RuntimeException('mail() refused the message');
        }
        return;
    }

    array_push(
        $headers,
        'To: ' . RECIPIENT,
        'Subject: ' . $subject,
        'Date: ' . date(DATE_RFC2822),
        'Message-ID: <' . bin2hex(random_bytes(16)) . '@upix.rs>'
    );
    $mime = implode("\r\n", $headers) . "\r\n\r\n" . $body;

    if ($config['transport'] === 'dry-run') {
        $file = $config['storage'] . '/dry-run-' . date('Ymd-His') . '-' . bin2hex(random_bytes(4)) . '.eml';
        if (file_put_contents($file, $mime) !== strlen($mime)) {
            throw new RuntimeException('dry-run file not written');
        }
        chmod($file, 0600);
        return;
    }
    smtpSend($config, $mime);
}

/* ---------- SMTP ---------- */

function smtpSend(array $config, string $mime): void
{
    $s = $config['smtp'];
    $implicit = $s['encryption'] === 'ssl';
    // certificate and host name verification stay on; 'cafile' only adds a trusted authority file
    $ssl = ['verify_peer' => true, 'verify_peer_name' => true, 'allow_self_signed' => false, 'peer_name' => $s['host']];
    if (!empty($s['cafile'])) {
        $ssl['cafile'] = $s['cafile'];
    }
    $socket = stream_socket_client(
        ($implicit ? 'ssl://' : 'tcp://') . $s['host'] . ':' . $s['port'],
        $errno,
        $error,
        TIMEOUT,
        STREAM_CLIENT_CONNECT,
        stream_context_create(['ssl' => $ssl])
    );
    if (!$socket) {
        throw new RuntimeException('smtp connection failed');
    }
    stream_set_timeout($socket, TIMEOUT);

    $hello = 'EHLO upix.rs';
    smtpRead($socket, [220], 'greeting');
    $features = smtpCommand($socket, $hello, [250], 'EHLO');
    if (!$implicit) {
        smtpCommand($socket, 'STARTTLS', [220], 'STARTTLS');
        if (stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT) !== true) {
            throw new RuntimeException('smtp TLS handshake failed');
        }
        $features = smtpCommand($socket, $hello, [250], 'EHLO');
    }

    if (preg_match('/^250[ -]AUTH\b.*\bPLAIN\b/mi', $features)) {
        smtpCommand($socket, 'AUTH PLAIN ' . base64_encode("\0{$s['username']}\0{$s['password']}"), [235], 'AUTH');
    } else {
        smtpCommand($socket, 'AUTH LOGIN', [334], 'AUTH');
        smtpCommand($socket, base64_encode($s['username']), [334], 'AUTH user');
        smtpCommand($socket, base64_encode($s['password']), [235], 'AUTH password');
    }

    smtpCommand($socket, "MAIL FROM:<{$config['from']}>", [250], 'MAIL');
    smtpCommand($socket, 'RCPT TO:<' . RECIPIENT . '>', [250, 251], 'RCPT');
    smtpCommand($socket, 'DATA', [354], 'DATA');
    // a line starting with a dot gets a second one, so it cannot end the message early
    smtpCommand($socket, preg_replace('/^\./m', '..', rtrim($mime, "\r\n")) . "\r\n.", [250], 'message');
    fwrite($socket, "QUIT\r\n"); // already accepted, whatever happens now
    fclose($socket);
}

function smtpCommand($socket, string $line, array $expect, string $step): string
{
    $data = $line . "\r\n";
    while ($data !== '') {
        $n = fwrite($socket, $data);
        if (!$n) {
            throw new RuntimeException("smtp write failed at $step");
        }
        $data = (string) substr($data, $n);
    }
    return smtpRead($socket, $expect, $step);
}

function smtpRead($socket, array $expect, string $step): string
{
    $reply = '';
    for ($i = 0; $i < 100; $i++) {
        $line = fgets($socket, 1024);
        if ($line === false) {
            throw new RuntimeException("smtp no reply at $step");
        }
        $reply .= $line;
        if (preg_match('/^\d{3}(?: |\r?$)/', $line)) {
            $code = (int) $line;
            if (!in_array($code, $expect, true)) {
                throw new RuntimeException("smtp $step answered $code");
            }
            return $reply;
        }
    }
    throw new RuntimeException("smtp reply too long at $step");
}
