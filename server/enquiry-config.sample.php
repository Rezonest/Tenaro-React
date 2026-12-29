<?php
/**
 * Settings for the Contact form (public/api/enquiry.php).
 *
 * On Hostinger:
 *  1. Choose an existing mailbox to send from (a real mailbox, not an alias). No new one is needed.
 *  2. In File Manager, open the folder that CONTAINS public_html (not public_html itself).
 *  3. Make a new file there called enquiry-config.php, paste this in and fill in the password.
 *
 * Never put the real password in this sample or on GitHub.
 */

return [
    'host' => 'smtp.hostinger.com',
    'port' => 465,
    'username' => 'business@tenaroglobal.com', // an existing mailbox that sends the enquiries
    'password' => '',
    'to' => ['info@tenaroglobal.com', 'md@tenaroglobal.com'], // who receives them
];
