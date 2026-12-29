# Tenaro Global EPC – React website (redesign)

A redesigned React (Vite + React Router) build of https://tenaroglobal.com. Same pages, text, logo, images and contact details, with a new professional corporate theme built around the original Tenaro blue.

## What changed in the redesign

- **Theme:** deep navy + Tenaro brand blue (`#134a96`) with a sky-blue accent. Headings in Archivo, body in Inter. All colours, radii and shadows are CSS variables at the top of `src/index.css`.
- **Header:** sticky header with a slim top bar (phone, email, hours, social), an About Us menu (dropdown only) with descriptions, a Brochure button (opens the Downloads on the Contact page) + Enquire button, and a slide-in drawer menu on mobile.
- **Home:** full-height hero with headline, key facts strip, intro with photo, five capability cards, an **animated world map**, sector tiles, "Why Tenaro", ISO credential strip and a closing call-to-action.
- **Animated Global Presence map** (`src/components/WorldMap.jsx`): dotted world drawn from `src/data/worldDots.js` (no map library, no network request), routes that draw out from the Pune head office, pulses travelling along each route, pulsing markers, hover labels and region filters. Edit the countries in the `REGIONS` list at the top of the file. Respects "reduce motion".
- **Inner pages:** shared page banner with breadcrumbs (`PageHero` in `src/components/ui.jsx`), consistent section headings, icon cards, and a call-to-action band on every page.
- **Services:** sticky sub-navigation that highlights the service in view.
- **Partners:** filter tabs (All / Domestic / International / Associates); a monogram is shown if a logo fails to load.
- **Certifications:** certificate cards with number and validity, full-size viewer (Esc to close).
- **Contact:** labelled form with enquiry type and company fields, contact cards, map with directions card.
- **Floating dock:** quick-contact panel and back-to-top button.
- **Copy fixes:** obvious typos from the live site were corrected (e.g. "Global Concectoors" → "Global Connectors", "Proces" → "Process", "Flesibility" → "Flexibil                             ity", "Tenare" → "Tenaro"). A few garbled lines were rewritten in plain words: the Energy sector line, the Solution Approach items "Capability Alignment" and "Cost Efficiency", and the Global Logistics / Global Connectivity cards on the Services page.
- New icons are inline SVG (`src/components/Icons.jsx`) – still no extra npm packages.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production files in /dist
npm run lint       # ESLint check
npm run preview    # preview the production build
```

Requires Node 18+.

## Pages

| Route | Page |
|---|---|
| `/` | Home (hero, intro, Key Capabilities, animated Global Presence map, Sectors, Why Tenaro, credentials) |
| `/about-us` | Redirects to Company Profile (About Us is a menu only) |
| `/company-profile` | Company Profile |
| `/mission-vision` | Our Mission & Vision |
| `/our-legacy` | Our Legacy |
| `/management` | Management (Chairman and Managing Director, leadership values) |
| `/certifications` | Certifications (click a certificate to enlarge) |
| `/our-partners` | Our Partners (Domestic / International / Associates) |
| `/products-solutions` | Products & Solutions |
| `/services` | Services |
| `/career` | Career |
| `/contact` | Contact us (form + map) |
| `/disclaimer`, `/privacy-policy` | Legal pages |

## Where to edit things

- **Phone, emails, address, map, social links, logo:** `src/data/site.js`
- **Downloads (Contact page, 5 PDFs):** `src/data/downloads.js`, files in `public/downloads/`
- **Page text:** `src/pages/*.jsx`
- **Header / footer / chat button / map:** `src/components/`
- **Shared blocks (page banner, section heading, call-to-action):** `src/components/ui.jsx`
- **Styles (colours, fonts, layout):** `src/index.css`. Brand colours are CSS variables at the top.

## Images

Older images load straight from the existing WordPress media library (`https://tenaroglobal.com/wp-content/uploads/...`).
**Before you shut down the WordPress site**, download those files into `public/uploads/` (same folder structure) and change `UPLOADS` in `src/data/site.js` to `'/uploads'`.

## Notes

- **Contact form:** **Submit** posts the enquiry to `public/api/enquiry.php`, which emails it to info@tenaroglobal.com and md@tenaroglobal.com through a Hostinger mailbox. The mailbox password lives only on the server, in `enquiry-config.php` one level above `public_html`: copy `server/enquiry-config.sample.php` and fill it in. It needs PHP, so with `npm run dev` or on GitHub Pages the form shows its error message instead.
- **Global Presence map:** the countries and partner locations are in the `REGIONS` list in `src/components/WorldMap.jsx` (longitude / latitude per place).
- **Hosting:** routes use the browser history, so the host must send every path to `index.html`. `public/_redirects` (Netlify) and `vercel.json` (Vercel) already handle this. On Apache/cPanel, add an `.htaccess` rewrite to `index.html`.
