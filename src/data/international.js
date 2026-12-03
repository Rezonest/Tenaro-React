// Data for the international (foreign-client) sections added in later phases.
//
// RULE: only real, verifiable information goes here. Never fill these with examples or guesses.
// Every list starts empty, and every UI that reads from this file must render nothing while its data is empty.
// Visible text belongs in src/i18n/<lang>.js; fields ending in `Key` hold a translation key, not text.
// Do not import from ./site here: site.js imports this file (for the Projects nav item),
// and a circular import would break module loading.

/**
 * Extra detail for one map region, shown in the region panel on the Global Presence map.
 * The panel always lists the region's countries (from src/data/markets.js) and a contact button;
 * "Sectors served" and "Typical scope" only appear when the matching array below has entries.
 * @typedef {Object} RegionDetail
 * @property {'me' | 'af' | 'am' | 'ap'} region  Map region id from src/data/markets.js.
 * @property {string[]} sectorKeys   Translation keys of sectors actually served there,
 *                                   e.g. 'home.sectors.energy.title', 'home.sectors.oilGas.title', 'home.sectors.process.title'.
 * @property {('turnkey' | 'balance' | 'trading')[]} scopes  Typical scope delivered there
 *                                   (labels: scope.turnkey = Turnkey EPC, scope.balance = Balance of Scope, scope.trading = Trading & Supply).
 * @property {{ name: string, role: string, email?: string, phone?: string, whatsapp?: string } | null} [localContact]
 *                                   A named local representative, only if one really exists. (Not displayed yet.)
 */

/** @type {RegionDetail[]} */
// TODO_REAL_DATA: per region (Middle East, Africa, Americas, Asia-Pacific): sectors actually served and typical scope delivered.
// Example shape (do not uncomment with guessed values):
// { region: 'af', sectorKeys: ['home.sectors.energy.title'], scopes: ['trading'] },
export const REGION_DETAILS = [];

/**
 * A real project reference, shown as a card on Home (first 3 entries) after the Sectors section.
 * Only add projects the client has agreed may be published.
 * @typedef {Object} CaseStudy
 * @property {string} country         Country name as it should appear, e.g. 'Zambia'.
 * @property {string} countryCode     ISO 3166-1 alpha-2 code, e.g. 'ZM' (used for the flag emoji).
 * @property {'energy' | 'oilGas' | 'process'} sector  Sector id used on the site.
 * @property {string} clientType      Type of client, without naming them unless permitted, e.g. 'Sugar mill'.
 * @property {string} scope           What Tenaro delivered, one or two sentences.
 * @property {string} outcome         Documented result, one sentence (no unverifiable figures).
 * @property {{ src: string, alt: string, width: number, height: number }} [image]  Optional photo with intrinsic size.
 */

/** @type {CaseStudy[]} */
// TODO_REAL_DATA: published-with-permission projects: country, countryCode, sector, clientType, scope, outcome, photo.
export const CASE_STUDIES = [];

/**
 * A client logo for a "Trusted by" strip.
 * @typedef {Object} ClientLogo
 * @property {string} name            Client's legal or trading name (used as alt text).
 * @property {string} logo            Image path (prefer /images/clients/...svg or .png).
 * @property {number} [width]         Intrinsic width in px (prevents layout shift; defaults to 160).
 * @property {number} [height]        Intrinsic height in px (defaults to 48).
 * @property {string} [url]           Optional client website.
 * @property {string} [countryCode]   Optional ISO 3166-1 alpha-2 code.
 * @property {boolean} permission     Must be true (written permission to display the logo) before it is shown.
 */

/** @type {ClientLogo[]} */
// TODO_REAL_DATA: client logos with written permission to display them.
export const CLIENT_LOGOS = [];

/**
 * A member of the leadership team.
 * @typedef {Object} Leader
 * Shown as a grid on About Us, after the Managing Director's message. Hidden while empty.
 * @property {string} name
 * @property {string} role            Job title, e.g. 'Managing Director'.
 * @property {string} bio             Short (40–60 word) biography.
 * @property {{ src: string, width: number, height: number } | null} photo  Professional headshot, or null (initials are shown).
 * @property {string} [linkedin]      Public LinkedIn profile URL.
 * @property {string[]} [languages]   Languages the person can do business in, e.g. ['en', 'hi', 'ar'].
 */

/** @type {Leader[]} */
// TODO_REAL_DATA: leadership names, titles, short bios, headshots and LinkedIn URLs (with each person's consent).
export const LEADERSHIP = [];

/**
 * An engineering, product or industry standard Tenaro actually designs, fabricates, supplies or tests to.
 * Separate from the ISO management-system certificates in site.js (CERTIFICATIONS).
 * Shown as chips on Services ("Standards & codes we work to"). Hidden while empty.
 * @typedef {Object} Standard
 * @property {string} code            Exact designation, e.g. 'ASME Section VIII Div. 1'.
 * @property {string} issuer          Issuing body, e.g. 'ASME'.
 * @property {string} [scopeKey]      Optional translation key: what Tenaro does to this standard (shown as a tooltip).
 * @property {'certified' | 'compliant'} basis  'certified' only with a valid certificate/stamp; otherwise 'compliant'.
 * @property {string} [evidence]      Optional link or path to the certificate or authorisation document.
 */

/** @type {Standard[]} */
// TODO_REAL_DATA: standards you genuinely work to (and which ones you hold certificates or stamps for).
export const STANDARDS = [];

/**
 * An export or trade service offered to foreign buyers (documentation, inspection, logistics…).
 * @typedef {Object} ExportService
 * @property {string} id              Stable id, e.g. 'third-party-inspection'.
 * @property {string} titleKey        Translation key for the service name.
 * @property {string} textKey         Translation key for a one-sentence description.
 * @property {string} icon            Icon name; must exist in the ICONS map in src/components/ExportStrip.jsx.
 * @property {string[]} [incoterms]   Incoterms 2020 rules offered for this service, e.g. ['FOB', 'CIF', 'DAP'].
 * @property {boolean} confirmed      Only items confirmed by Tenaro are shown. The strip is hidden while none are.
 */

/** @type {ExportService[]} */
// TODO_REAL_DATA: confirm each item (set confirmed: true) and check its wording in src/i18n/en.js (export.*).
// For 'indian-ports': should the text name specific ports? For 'incoterms': which rules do you quote?
export const EXPORT_SERVICES = [
  { id: 'indian-ports', titleKey: 'export.ports.title', textKey: 'export.ports.text', icon: 'Ship', confirmed: false },
  {
    id: 'incoterms',
    titleKey: 'export.incoterms.title',
    textKey: 'export.incoterms.text',
    icon: 'Scale',
    incoterms: ['FOB', 'CIF', 'DAP'],
    confirmed: false,
  },
  { id: 'export-documentation', titleKey: 'export.docs.title', textKey: 'export.docs.text', icon: 'FileText', confirmed: false },
  { id: 'pre-dispatch-inspection', titleKey: 'export.fat.title', textKey: 'export.fat.text', icon: 'ClipboardCheck', confirmed: false },
  { id: 'third-party-inspection', titleKey: 'export.tpi.title', textKey: 'export.tpi.text', icon: 'ShieldCheck', confirmed: false },
];

/**
 * Company and office facts that foreign buyers use for supplier registration and due diligence.
 * Address, phone and email: use CONTACT from site.js (kept in one place there).
 * Any field left null must not be shown.
 * @typedef {Object} Office
 * @property {string} timeZone          IANA time zone of the head office.
 * @property {string | null} whatsapp   WhatsApp Business number in E.164 form, e.g. '+919096309116'.
 * @property {string | null} cin        Corporate Identification Number (Ministry of Corporate Affairs).
 * @property {string | null} gstin      GST registration number.
 * @property {string | null} iec        Import Export Code (DGFT).
 * @property {string | null} dunsNumber D-U-N-S number, if registered.
 * @property {string | null} gccHoursKey    Translation key describing hours covered for GCC (Sunday–Thursday) enquiries.
 * @property {string | null} responseTime   Committed first-response time, shown on Contact under "Book a call",
 *                                          e.g. 'We reply to enquiries within one business day.' Hidden while null.
 */

/** @type {Office} */
export const OFFICE = {
  timeZone: 'Asia/Kolkata',
  // Shown as-is in the quick-contact panel; the wa.me link uses its digits only. Include the country code.
  whatsapp: null, // TODO_REAL_DATA: WhatsApp Business number, e.g. '+91 90963 09116' (confirm it is on WhatsApp)
  cin: null, // TODO_REAL_DATA: Corporate Identification Number
  gstin: null, // TODO_REAL_DATA: GSTIN
  iec: null, // TODO_REAL_DATA: Import Export Code
  dunsNumber: null, // TODO_REAL_DATA: D-U-N-S number, if registered
  gccHoursKey: null, // TODO_REAL_DATA: whether enquiries are answered on Sundays (GCC working day), and the hours
  responseTime: null, // TODO_REAL_DATA: first-response time you can commit to, as a sentence
};

/**
 * Countries offered in the Contact form's required "Country" select (in this order).
 * `code` is ISO 3166-1 alpha-2 (label key map.country.<code>); 'other' is the catch-all.
 * `name` is the English name used in the enquiry email and for matching router state { country }.
 * @type {{ code: string, name: string }[]}
 */
export const CONTACT_COUNTRIES = [
  { code: 'SA', name: 'Saudi Arabia' },
  { code: 'AE', name: 'United Arab Emirates' },
  { code: 'OM', name: 'Oman' },
  { code: 'YE', name: 'Yemen' },
  { code: 'NG', name: 'Nigeria' },
  { code: 'GH', name: 'Ghana' },
  { code: 'ET', name: 'Ethiopia' },
  { code: 'KE', name: 'Kenya' },
  { code: 'TZ', name: 'Tanzania' },
  { code: 'MW', name: 'Malawi' },
  { code: 'ZM', name: 'Zambia' },
  { code: 'ZA', name: 'South Africa' },
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'BR', name: 'Brazil' },
  { code: 'GT', name: 'Guatemala' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'DE', name: 'Germany' },
  { code: 'SG', name: 'Singapore' },
  { code: 'AU', name: 'Australia' },
  { code: 'IN', name: 'India' },
  { code: 'other', name: 'Other' },
];

/** Options for the Contact form's "Requirement" select. `name` is the English text used in the enquiry email. */
export const CONTACT_REQUIREMENTS = [
  { id: 'turnkey', key: 'contact.req.turnkey', name: 'Turnkey EPC' },
  { id: 'balance', key: 'contact.req.balance', name: 'Balance of Scope' },
  { id: 'equipment', key: 'contact.req.equipment', name: 'Equipment supply' },
  { id: 'sourcing', key: 'contact.req.sourcing', name: 'Sourcing & trade' },
  { id: 'partnership', key: 'contact.req.partnership', name: 'Partnership' },
];
