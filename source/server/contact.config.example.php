<?php
/**
 * Template for the contact form settings. This file holds no real secrets.
 *
 * 1. Copy it to  www/upix.rs/private/contact.config.php  (next to public_html, NOT inside it).
 * 2. Replace every CHANGE_ME value in that copy. Never commit the copy to Git.
 * 3. Set permissions: the file 600, the private folder 700.
 *
 * While 'secret' is still CHANGE_ME the endpoint answers 503 and accepts nothing.
 */
return [
    // How messages leave the server:
    //   'dry-run'  nothing is sent; the message is saved as a .eml file in the storage folder.
    //              The visitor is still told it was sent, so use this for testing only,
    //              and delete the saved files afterwards (they contain personal data).
    //   'mail'     PHPMailer hands the message to the hosting's own mail server; no password.
    //              The domain's SPF record must include the hosting (see README.md).
    //   'smtp'     PHPMailer sends through a mailbox or mail service with the settings below.
    'transport' => 'dry-run',

    // Sender address. It must be an @upix.rs mailbox or alias that exists on the hosting.
    // The recipient is fixed in contact.php (hello@upix.rs); replies go to the visitor.
    'from' => 'website@upix.rs',

    // Used only to scramble visitor IP addresses for rate limiting. At least 32 random
    // characters, for example the output of:  php -r "echo bin2hex(random_bytes(32));"
    'secret' => 'CHANGE_ME_to_at_least_32_random_characters',

    // Pages allowed to submit the form, exactly as the browser sends them (no trailing slash).
    // Add 'https://www.upix.rs' only if the site is served there without redirecting.
    'allowed_origins' => ['https://upix.rs'],

    // true ONLY if the domain is proxied through Cloudflare (orange cloud). Otherwise a
    // visitor could fake their IP address and get around the rate limit.
    'behind_cloudflare' => false,

    // Needed only for 'transport' => 'smtp'. Take the values from the hosting control panel
    // (SiteGround: Email > Accounts > Mail Configuration).
    'smtp' => [
        'host' => 'CHANGE_ME.example.com', // the name on the server's TLS certificate
        'port' => 465,                     // 465 with 'ssl', 587 with 'tls'
        'encryption' => 'ssl',             // 'ssl' = TLS from the start, 'tls' = STARTTLS
        'username' => 'website@upix.rs',   // usually the full mailbox address
        'password' => 'CHANGE_ME',
        // 'cafile' => '/path/to/ca.pem',  // only for a private certificate authority
    ],

    // Folder for rate limit data and dry-run messages. Default: private/contact-rate
    // (created automatically with permissions 700).
    // 'storage' => '/absolute/path/outside/public_html/contact-rate',
];
