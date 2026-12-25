<?php
// Runs on the server during a deploy (deploy.yml), in www/upix.rs. $in: base64 JSON with the optional SMTP username and
// password. Without them the form sends through the hosting's own mail server.
// Writes private/contact.config.php for site/api/contact.php. Prints no secrets.
const MARK = '// Written by .github/contact-config.php on deploy: change the GitHub secrets, not this file.';
$file = 'private/contact.config.php';
$old = is_file($file) ? (string) file_get_contents($file) : '';
if ($old !== '' && strpos($old, MARK) === false) {
    echo "Contact form: the server's own settings file was kept\n";
    exit(0);
}
$smtp = json_decode((string) base64_decode($in), true);
if (!is_array($smtp)) {
    fwrite(STDERR, "Contact form: settings not readable\n");
    exit(1);
}
$user = trim($smtp['username'] ?? '');
$pass = trim($smtp['password'] ?? '');
$useSmtp = $user !== '' && $pass !== '';
$before = $old !== '' ? require $file : [];
$config = [
    'transport' => $useSmtp ? 'smtp' : 'mail',
    'from' => 'website@upix.rs',
    'secret' => $before['secret'] ?? bin2hex(random_bytes(32)),
    'allowed_origins' => ['https://upix.rs'],
    'behind_cloudflare' => true,
];
if ($useSmtp) {
    $config['smtp'] = ['host' => 'smtp-relay.brevo.com', 'port' => 587, 'encryption' => 'tls', 'username' => $user, 'password' => $pass];
}
umask(0077);
if (!is_dir('private') && !mkdir('private', 0700)) {
    fwrite(STDERR, "Contact form: private/ could not be created\n");
    exit(1);
}
$new = "<?php\n" . MARK . "\nreturn " . var_export($config, true) . ";\n";
if (file_put_contents("$file.tmp", $new) !== strlen($new) || !chmod("$file.tmp", 0600) || !rename("$file.tmp", $file)) {
    fwrite(STDERR, "Contact form: settings could not be written\n");
    exit(1);
}
echo "Contact form: settings written, transport {$config['transport']}\n";
