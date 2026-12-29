<?php
/**
 * Receives the Contact form (POST, JSON) and emails it to Tenaro through the Hostinger mailbox (SMTP).
 * The mailbox login is NOT in this file: see server/enquiry-config.sample.php in the repository.
 *
 * Answers with JSON: { "ok": true } or { "ok": false, "error": "method|invalid|busy|config|send" }
 */

declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

const MAX_BYTES = 40000;
const PER_VISITOR = 5; // messages per visitor in 15 minutes
const PER_VISITOR_SECONDS = 900;
const PER_SITE = 60; // messages from everyone together in 1 hour
const PER_SITE_SECONDS = 3600;
const SMTP_TIMEOUT = 10;

function answer(int $status, ?string $error = null): void
{
    http_response_code($status);
    echo json_encode($error === null ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    exit;
}

/** The settings file sits one level above public_html, so visitors cannot reach it and uploads do not replace it. */
function loadConfig(): ?array
{
    // Usually the same folder; they differ if the host publishes public_html through a link to another folder
    $files = array_unique([
        dirname($_SERVER['DOCUMENT_ROOT'] ?? __DIR__) . '/enquiry-config.php',
        dirname(__DIR__, 2) . '/enquiry-config.php',
    ]);
    $found = array_values(array_filter($files, static fn ($file) => @is_file($file)));
    if ($found === []) {
        error_log('Enquiry form: settings file not found at ' . implode(' or ', $files));
        return null;
    }
    $config = require $found[0];
    foreach (['host', 'port', 'username', 'password', 'to'] as $key) {
        if (!is_array($config) || empty($config[$key])) {
            error_log("Enquiry form: '$key' is missing in enquiry-config.php");
            return null;
        }
    }
    return $config;
}

/** One line of text: no line breaks or control characters, so nothing can be added to the email headers. */
function line(array $data, string $key, int $max): string
{
    $value = $data[$key] ?? '';
    if (!is_string($value)) {
        answer(422, 'invalid');
    }
    $value = trim((string) preg_replace('/[\p{Cc}\x{2028}\x{2029}]+/u', ' ', $value));
    if (!preg_match('/^.{0,' . $max . '}$/us', $value)) {
        answer(422, 'invalid');
    }
    return $value;
}

/** Simple spam limit. Keeps only a scrambled form of the visitor's address, and drops it after an hour. */
function underLimit(string $secret): bool
{
    $handle = @fopen(sys_get_temp_dir() . '/tenaro-enquiries-' . substr(hash('sha256', __DIR__), 0, 12) . '.json', 'c+');
    if ($handle === false || !flock($handle, LOCK_EX)) {
        return true; // never lose a real enquiry because the counter is unavailable
    }
    $now = time();
    $visitor = hash_hmac('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|' . ($_SERVER['HTTP_X_FORWARDED_FOR'] ?? ''), $secret);
    $entries = json_decode((string) stream_get_contents($handle), true);
    $entries = array_values(array_filter(
        is_array($entries) ? $entries : [],
        static fn ($e) => is_array($e) && ($e[0] ?? 0) > $now - PER_SITE_SECONDS
    ));
    $mine = array_filter($entries, static fn ($e) => $e[1] === $visitor && $e[0] > $now - PER_VISITOR_SECONDS);
    $allowed = count($entries) < PER_SITE && count($mine) < PER_VISITOR;
    if ($allowed) {
        $entries[] = [$now, $visitor];
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, (string) json_encode($entries));
    fclose($handle);
    return $allowed;
}

/** Encodes header text so that names in any language arrive correctly. */
function headerText(string $text): string
{
    $parts = array_chunk(preg_split('//u', $text, -1, PREG_SPLIT_NO_EMPTY), 11);
    return implode("\r\n ", array_map(static fn ($p) => '=?UTF-8?B?' . base64_encode(implode('', $p)) . '?=', $parts));
}

/** Plain version of the email, for apps that do not show formatted mail. */
function textBody(array $fields): string
{
    $lines = ['New enquiry from the website', ''];
    foreach ($fields as $label => $value) {
        $lines[] = $label === 'Message' ? "\r\nMessage:\r\n" . ($value ?: '-') : "$label: " . ($value ?: '-');
    }
    return implode("\r\n", array_merge($lines, ['', 'Press Reply to answer the visitor.']));
}

/** Formatted version. Email apps ignore style sheets, so the styles are written on each element. */
function htmlBody(array $fields): string
{
    $safe = static fn (string $v): string => htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $rows = '';
    foreach ($fields as $label => $value) {
        $shown = $value === '' ? '<span style="color:#677487">-</span>' : nl2br($safe($value));
        if ($label === 'Email') {
            $shown = '<a href="mailto:' . $safe($value) . '" style="color:#134a96">' . $safe($value) . '</a>';
        } elseif ($label === 'Phone number') {
            $shown = '<a href="tel:' . preg_replace('/[^0-9+]/', '', $value) . '" style="color:#134a96">' . $safe($value) . '</a>';
        }
        $cell = 'padding:12px 24px;border-bottom:1px solid #e2e8f0;vertical-align:top;';
        $rows .= $label === 'Message'
            ? '<tr><td colspan="2" style="padding:16px 24px"><strong>Message</strong><div dir="auto" style="margin-top:8px;padding:14px 16px;background:#eef6ff;border-radius:8px;word-break:break-word">' . $shown . '</div></td></tr>'
            : "<tr><td style=\"{$cell}width:130px;font-weight:bold\">$label</td><td dir=\"auto\" style=\"{$cell}word-break:break-word\">$shown</td></tr>";
    }
    return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>'
        . '<body style="margin:0;padding:24px 12px;background:#eef6ff">'
        . '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#0e1a2b">'
        . '<tr><td colspan="2" style="padding:20px 24px;background:#134a96;color:#ffffff"><div style="font-size:13px">Tenaro Global EPC Private Limited</div><div style="font-size:20px;font-weight:bold">New enquiry from the website</div></td></tr>'
        . $rows
        . '<tr><td colspan="2" style="padding:14px 24px;background:#eef6ff;font-size:13px;color:#3b4859">Press Reply to answer the visitor.</td></tr>'
        . '</table></body></html>';
}

function smtp($socket, ?string $command, int $expected, string $step): void
{
    if ($command !== null && fwrite($socket, $command . "\r\n") === false) {
        throw new RuntimeException("$step: connection lost");
    }
    do {
        $reply = fgets($socket, 2048);
        if ($reply === false) {
            throw new RuntimeException("$step: no reply");
        }
    } while (isset($reply[3]) && $reply[3] === '-');
    if ((int) substr($reply, 0, 3) !== $expected) {
        throw new RuntimeException("$step: " . trim($reply));
    }
}

function sendMail(array $config, string $replyTo, string $replyName, string $subject, array $fields): void
{
    $from = $config['username'];
    $recipients = (array) $config['to'];
    $domain = substr((string) strrchr($from, '@'), 1);
    $boundary = 'tenaro-' . bin2hex(random_bytes(12));

    $message = implode("\r\n", [
        'Date: ' . date(DATE_RFC2822),
        'Message-ID: <' . bin2hex(random_bytes(16)) . '@' . $domain . '>',
        'From: ' . headerText('Tenaro website') . " <$from>",
        'To: ' . implode(', ', $recipients),
        'Reply-To: ' . headerText($replyName) . " <$replyTo>",
        'Subject: ' . headerText($subject),
        'MIME-Version: 1.0',
        "Content-Type: multipart/alternative;\r\n boundary=\"$boundary\"",
        '',
        "--$boundary",
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        '',
        chunk_split(base64_encode(textBody($fields)), 76, "\r\n") . "--$boundary",
        'Content-Type: text/html; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        '',
        chunk_split(base64_encode(htmlBody($fields)), 76, "\r\n") . "--$boundary--",
    ]);

    $socket = @stream_socket_client("ssl://{$config['host']}:{$config['port']}", $code, $reason, SMTP_TIMEOUT);
    if ($socket === false) {
        throw new RuntimeException("connect: $reason");
    }
    stream_set_timeout($socket, SMTP_TIMEOUT);
    try {
        smtp($socket, null, 220, 'greeting');
        smtp($socket, "EHLO $domain", 250, 'EHLO');
        smtp($socket, 'AUTH LOGIN', 334, 'AUTH');
        smtp($socket, base64_encode($config['username']), 334, 'username');
        smtp($socket, base64_encode($config['password']), 235, 'password');
        smtp($socket, "MAIL FROM:<$from>", 250, 'MAIL FROM');
        $accepted = 0;
        foreach ($recipients as $to) {
            try {
                smtp($socket, "RCPT TO:<$to>", 250, "RCPT TO $to");
                $accepted++;
            } catch (RuntimeException $e) {
                error_log('Enquiry form: ' . $e->getMessage()); // one bad address must not stop the others
            }
        }
        if ($accepted === 0) {
            throw new RuntimeException('no address accepted the message');
        }
        smtp($socket, 'DATA', 354, 'DATA');
        smtp($socket, $message . "\r\n.", 250, 'message');
        @fwrite($socket, "QUIT\r\n");
    } finally {
        fclose($socket);
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    answer(405, 'method');
}
// Requiring JSON also stops other websites from posting to this script through a visitor's browser
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
    answer(415, 'invalid');
}
$raw = (string) file_get_contents('php://input', false, null, 0, MAX_BYTES + 1);
$data = strlen($raw) > MAX_BYTES ? null : json_decode($raw, true);
if (!is_array($data)) {
    answer(422, 'invalid');
}

$first = line($data, 'first', 100);
$last = line($data, 'last', 100);
$phone = line($data, 'phone', 40);
$email = line($data, 'email', 200);
$company = line($data, 'company', 200);
$country = line($data, 'country', 100);
$requirement = line($data, 'requirement', 200);
$topic = line($data, 'topic', 100);
$region = line($data, 'region', 100);
$trap = line($data, 'trap', 500); // hidden field: people never see it, spam robots fill it in
$message = $data['message'] ?? '';

if (
    $trap !== '' || $first === '' || $last === '' || $country === ''
    || !preg_match('/^[0-9+ ()-]{6,}$/', $phone)
    || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || !is_string($message) || !preg_match('/^.{0,5000}$/us', $message)
) {
    answer(422, 'invalid');
}

$config = loadConfig();
if ($config === null) {
    answer(500, 'config');
}
if (!underLimit($config['password'])) {
    answer(429, 'busy');
}

// Same labels and order as the form on the website
$fields = [
    'First name' => $first,
    'Last name' => $last,
    'Phone number' => $phone,
    'Email' => $email,
    'Company' => $company,
    'Country' => $country,
    'Requirement' => $requirement,
    'Enquiry type' => $topic,
    'Project region' => $region,
    'Message' => trim((string) preg_replace('/\r\n|\r|\n/', "\r\n", $message)),
];

try {
    sendMail($config, $email, "$first $last", ($topic ?: 'Enquiry') . ": website enquiry from $first $last", $fields);
} catch (Throwable $e) {
    error_log('Enquiry form: ' . $e->getMessage());
    answer(502, 'send');
}
answer(200);
