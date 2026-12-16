import { UPLOADS } from './images';
import { CASE_STUDIES } from './international';
import { WEBP } from './webp';

// Images are self-hosted: each file sits in public/images/ under its original WordPress file name,
// e.g. img('2026/04/Hero.png') -> '/images/Hero.png' (originally `${UPLOADS}/2026/04/Hero.png`).
// Where a smaller WebP copy exists (listed in webp.js) it is served instead: '/images/Hero.png.webp'.
// All file names are currently unique; keep them unique when adding images.
export { UPLOADS };
export const img = (path) => {
  const file = path.split('/').pop();
  return WEBP.has(file) ? `/images/${file}.webp` : `/images/${file}`;
};

// Public site address (no trailing slash): used for og:url and the canonical link.
// index.html repeats it (and the company details below) in its Open Graph tags and JSON-LD: keep them in sync.
export const SITE_URL = 'https://tenaroglobal.com';

export const COMPANY = {
  name: 'Tenaro Global EPC Private Limited',
  shortName: 'Tenaro Global EPC Pvt Ltd',
  logo: img('2026/03/cropped-WhatsApp-Image-2026-03-13-at-3.46.09-PM.jpeg'),
  favicon: img('2026/04/cropped-fav.png'),
  brochure: img('2026/05/Tenaro-Brochure.pdf'),
  tagline: 'Global Reach. Personalized Precision.',
  blurb:
    'A multi-sector Engineering, Procurement and Construction company delivering efficient project execution and strategic trade solutions across global markets.',
};

export const CONTACT = {
  phoneDisplay: '+91 90963 09116',
  phoneTopBar: '+91 90963 09116',
  phoneHref: 'tel:+919096309116',
  email: 'info@tenaroglobal.com',
  internationalEmail: 'international.business@tenaroglobal.com',
  businessEmail: 'business@tenaroglobal.com',
  mdEmail: 'md@tenaroglobal.com',
  hrEmail: 'hr@tenaroglobal.com',
  address:
    'Gera’s Imperium Gateway, C Tower, C-346, Nashik Phata Metro, Bhosari, Pune, Maharashtra 411034',
  mapLink:
    'https://www.google.com/maps/place/Tenaro+Global+EPC+Private+Limited/@18.609779,73.82075,8z/data=!4m6!3m5!1s0x3bc2b98626e1e237:0x9bf1de93130367c6!8m2!3d18.6097793!4d73.8207501!16s%2Fg%2F11z15mrwjc?hl=en-US&entry=ttu',
  mapEmbed:
    'https://maps.google.com/maps?q=Tenaro%20Global%20EPC%20Private%20Limited&t=m&z=13&output=embed&iwloc=near',
  hours: ['Monday – Saturday: 9:00 AM – 6:00 PM', 'Sunday — Closed', 'Time Zone: IST (UTC+5:30)'],
  // Translation keys for the same lines (migrated components use these; `hours` stays for pages not yet migrated)
  hoursKeys: ['hours.weekdays', 'hours.sunday', 'hours.timezone'],
};

// Machine-readable version of CONTACT.hours, used for the live "Office open / closed" status.
// days: 0 = Sunday … 6 = Saturday. open/close: minutes after midnight, local office time.
// Public holidays are not modelled.
export const OFFICE_HOURS = {
  timeZone: 'Asia/Kolkata',
  days: [1, 2, 3, 4, 5, 6],
  open: 9 * 60,
  close: 18 * 60,
};

export const SOCIAL = [
  { name: 'Linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/tenaro-global/posts/?feedView=all' },
  { name: 'X-twitter', label: 'X (Twitter)', href: 'https://x.com/tenaroglobalepc' },
  { name: 'Instagram', label: 'Instagram', href: 'https://www.instagram.com/tenaroglobalepc/' },
  { name: 'Facebook', label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61583696552337' },
];

// `label` / `note` / `name` keep the English originals for pages not yet migrated to i18n;
// migrated components read the translation keys (`labelKey`, `noteKey`, `nameKey`) through t().
export const ABOUT_MENU = [
  { label: 'Company Profile', labelKey: 'about.companyProfile', to: '/company-profile', note: 'Who we are and what we do', noteKey: 'about.companyProfile.note' },
  { label: 'Our Mission & Vision', labelKey: 'about.missionVision', to: '/mission-vision', note: 'Where we are headed', noteKey: 'about.missionVision.note' },
  { label: 'Our Legacy', labelKey: 'about.legacy', to: '/our-legacy', note: 'A strategic extension of the Dehu Group', noteKey: 'about.legacy.note' },
  { label: 'Certifications', labelKey: 'about.certifications', to: '/certifications', note: 'ISO 9001, 14001 and 45001', noteKey: 'about.certifications.note' },
  { label: 'Our Partners', labelKey: 'about.partners', to: '/our-partners', note: 'Our industrial ecosystem', noteKey: 'about.partners.note' },
  { label: 'Our Global Presence', labelKey: 'about.globalPresence', to: '/our-global-presence', note: 'A truly global engineering network', noteKey: 'about.globalPresence.note' },
];

// "Projects" appears only once there is at least one case study to show.
export const HAS_PROJECTS = CASE_STUDIES.length > 0;

export const NAV = [
  { label: 'Home', labelKey: 'nav.home', to: '/' },
  { label: 'About Us', labelKey: 'nav.about', to: '/about-us', children: ABOUT_MENU },
  { label: 'Products & Solutions', labelKey: 'nav.products', to: '/products-solutions' },
  { label: 'Services', labelKey: 'nav.services', to: '/services' },
  ...(HAS_PROJECTS ? [{ label: 'Projects', labelKey: 'nav.projects', to: '/projects' }] : []),
  { label: 'Career', labelKey: 'nav.career', to: '/career' },
  { label: 'Contact us', labelKey: 'nav.contact', to: '/contact' },
];

export const FOOTER_ABOUT = ABOUT_MENU;

export const CERTIFICATIONS = [
  { code: 'ISO 9001:2015', name: 'Quality Management System', nameKey: 'cert.qms' },
  { code: 'ISO 14001:2015', name: 'Environmental Management System', nameKey: 'cert.ems' },
  { code: 'ISO 45001:2018', name: 'Occupational Health & Safety Management System', nameKey: 'cert.ohs' },
];
