# Hosting setup for upix.rs (SiteGround)

`npm run build:live` puts two files from this folder into the web root: `.htaccess` and `api/contact.php`.
`contact.config.example.php` is a template and is never deployed. This repository is public: real settings and
passwords belong only on the server.

## 1. Before the first deploy

1. Compare any `.htaccess` already in `www/upix.rs/public_html/` with the one here. The deploy overwrites it, so move
   rules that must stay (for example a PHP version handler added by Site Tools) into `source/server/.htaccess`.
2. Set PHP 8.0 or newer for the site (tested on 8.0, 8.3 and 8.4).

## 2. Contact form

**Automatic (current setup).** The deploy writes `private/contact.config.php`. PHPMailer sends from `website@upix.rs`
through SiteGround's own mail server to `hello@upix.rs` (Microsoft 365); no password is needed. Two conditions:

- The SPF record of upix.rs must include SiteGround (`include:_spf.mailspamprotection.com`), or Microsoft 365 may put the
  messages in quarantine (the DMARC policy is `quarantine`).
- SiteGround must treat mail for upix.rs as remote (MX: Microsoft 365), not deliver it to a mailbox of its own.

Optional: with the GitHub secrets `CONTACT_SMTP_USER` and `CONTACT_SMTP_KEY` (Brevo SMTP login and key) PHPMailer sends
through Brevo instead. Run the deploy workflow again after a change. A settings file made by hand is never overwritten.

**By hand.**

1. Make sure `hello@upix.rs` receives mail. Create a sender mailbox, for example `website@upix.rs`.
2. Create `www/upix.rs/private/` next to `public_html`, not inside it. Permissions 700.
3. Copy `contact.config.example.php` to `www/upix.rs/private/contact.config.php`. Permissions 600.
4. Fill in that copy:
   - `secret`: the output of `php -r "echo bin2hex(random_bytes(32));"`
   - `from`: the sender mailbox
   - `transport`: `smtp`
   - `smtp`: host, port, username and password from Site Tools > Email > Accounts > Mail Configuration
     (465 with `ssl`, or 587 with `tls`)
   - `behind_cloudflare`: `true` while the domain is proxied by Cloudflare (it was on 24 December 2026). Without it all
     visitors can share one rate limit.
5. Check SPF, DKIM and DMARC for upix.rs.
6. Test with `dry-run` first: the message is saved in `private/contact-rate/` and nothing is sent. Then switch to
   `smtp` and, once Stefan agrees, send one real message. It must reach the inbox, and Reply must go to the visitor.
7. Delete the saved `.eml` files. Never leave `dry-run` on the public site: visitors would be told their message was sent.

If the form reports an error, look for `upix contact:` in the PHP error log.

| Answer | Meaning |
|---|---|
| 503 `config` | the settings file is missing, incomplete or still has `CHANGE_ME` values |
| 502 `send` | the mail server refused the message |
| 403 `origin` | the page address is not in `allowed_origins` |
| 429 `rate` | more than 5 messages an hour from one visitor, or 40 a day in total |

## 3. After the deploy

- `http://upix.rs`, `http://www.upix.rs` and `https://www.upix.rs` redirect once to `https://upix.rs/`.
- `/work/minglo` redirects to `/work/minglo/`; `/nope/` shows the 404 page with status 404.
- `https://upix.rs/api/contact.php` opened in a browser answers 405, and `contact.config.php` is not reachable.
- Pages are served with `Cache-Control: no-cache`. If Cloudflare or SiteGround caches HTML, purge it after each deploy.
- Images in `/assets/img/` keep their names. If they are cached for a year, purge the cache or rename a replaced image.
- Turn on Brotli or gzip for HTML, CSS, JS and SVG.
- Remove `Crawl-delay` by letting the new `robots.txt` replace the old one, then submit
  `https://upix.rs/sitemap.xml` in Google Search Console.
