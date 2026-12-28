// "Our Global Presence" page data, taken from https://tenaroglobal.com/our-global-presence/ (map script).
// Company names, cities, logos, pin coordinates and card positions are copied exactly from the live page.
import { img, publicUrl } from './site';

/** Company logos (files in public/images/, originally wp-content/uploads/2026/11/). Intrinsic sizes in px. */
export const LOGOS = {
  apex: { src: img('2026/11/apex.png'), width: 203, height: 162 },
  fusion: { src: img('2026/11/fusion.png'), width: 386, height: 114 },
  grandspan: { src: img('2026/11/grandspan.png'), width: 345, height: 110 },
  stochos: { src: img('2026/11/stochos.png'), width: 204, height: 136 },
  tekno: { src: img('2026/11/tekno.png'), width: 355, height: 116 },
  stratech: { src: img('2026/11/stratech.png'), width: 348, height: 93 },
  tenaro: { src: publicUrl('/images/tenaro-logo-plain.png'), width: 646, height: 151 },
};

/**
 * Map pins. `ll` = [longitude, latitude]. Place names: places.<id> in src/i18n/pages.
 * @type {Record<string, { ll: [number, number] }>}
 */
export const LOCATIONS = {
  jax: { ll: [-81.66, 30.33] },
  tor: { ll: [-79.76, 43.68] },
  gua: { ll: [-90.51, 14.63] },
  sao: { ll: [-46.63, -23.55] },
  lon: { ll: [-0.13, 51.51] },
  fra: { ll: [8.68, 50.11] },
  acc: { ll: [-0.19, 5.6] },
  dxb: { ll: [55.27, 25.2] },
  nbo: { ll: [36.82, -1.29] },
  sin: { ll: [103.82, 1.35] },
  per: { ll: [115.86, -31.95] },
};

/**
 * Companies shown as cards around the map. `left` / `top` place the card on the map stage (percent),
 * `from` is the side the card slides in from.
 * `page` (optional) is the company's own page: a key of COMPANY_PAGES in companies.js, linked from the pin dialog.
 * `site` (optional) is the company's own website, linked from the pin dialog (opens in a new tab).
 * @type {{ name: string, logo: keyof typeof LOGOS, loc: keyof typeof LOCATIONS, left: number, top: number, from: 'left' | 'right' | 'top' | 'bottom', page?: string, site?: string }[]}
 */
export const COMPANIES = [
  { name: 'Tenaro Global USA LLC', logo: 'tenaro', loc: 'jax', left: 2.2, top: 33, from: 'left', page: 'usa' },
  { name: 'Tenaro Global UG', logo: 'tenaro', loc: 'fra', left: 51, top: 4.7, from: 'top', page: 'germany' },
  { name: 'Grandspan Engineering ＆ Projects Limited', logo: 'grandspan', loc: 'lon', left: 28, top: 4.7, from: 'top', site: 'https://grandspan.co.uk/' },
  { name: 'Fusion Global EPC Pte Ltd', logo: 'fusion', loc: 'sin', left: 81, top: 36, from: 'right' },
  { name: 'Stratech', logo: 'stratech', loc: 'gua', left: 2.2, top: 61, from: 'left', site: 'https://stratech.in/' },
  { name: 'Tekno Vyote Engineering Solutions Limited', logo: 'tekno', loc: 'nbo', left: 57, top: 79, from: 'bottom', site: 'https://teknovyoteeng.com/' },
  { name: 'Tenaro Global Brazil', logo: 'tenaro', loc: 'sao', left: 19, top: 79, from: 'bottom' },
  { name: 'Stochos Engineering ＆ Projects Ltd', logo: 'stochos', loc: 'acc', left: 38, top: 79, from: 'bottom', site: 'https://www.stochosengg.com/' },
  { name: 'Tenaro Global UAE LLC', logo: 'tenaro', loc: 'dxb', left: 81, top: 9, from: 'right', page: 'uae' },
  { name: 'Tenaro Global Canada Inc', logo: 'tenaro', loc: 'tor', left: 2.2, top: 5, from: 'left', page: 'canada' },
  { name: 'Apex Projects ＆ Services', logo: 'apex', loc: 'per', left: 81, top: 66, from: 'right', site: 'https://apexprojectsandservices.com/' },
];

/**
 * Regions for the company list under the map, in display order. `locs` are LOCATIONS keys, in the order shown;
 * every company on the map must be in exactly one region. Region names: globalPresence.region.<id> in src/i18n.
 * @type {{ id: string, locs: (keyof typeof LOCATIONS)[] }[]}
 */
export const REGIONS = [
  { id: 'americas', locs: ['jax', 'tor', 'sao', 'gua'] },
  { id: 'europe', locs: ['fra', 'lon'] },
  { id: 'mea', locs: ['dxb', 'nbo', 'acc'] },
  { id: 'apac', locs: ['sin', 'per'] },
];
