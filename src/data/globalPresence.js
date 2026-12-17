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
  tenaro: { src: publicUrl('/images/tenaro-logo.webp'), width: 900, height: 270 },
};

/**
 * Map pins. `ll` = [longitude, latitude].
 * @type {Record<string, { label: string, ll: [number, number] }>}
 */
export const LOCATIONS = {
  jax: { label: 'Jacksonville, United States', ll: [-81.66, 30.33] },
  tor: { label: 'Canada', ll: [-79.38, 43.65] },
  gua: { label: 'Guatemala City, Guatemala', ll: [-90.51, 14.63] },
  sao: { label: 'Brazil', ll: [-46.63, -23.55] },
  lon: { label: 'London, United Kingdom', ll: [-0.13, 51.51] },
  fra: { label: 'Frankfurt, Germany', ll: [8.68, 50.11] },
  acc: { label: 'Accra, Ghana', ll: [-0.19, 5.6] },
  dxb: { label: 'Dubai, UAE', ll: [55.27, 25.2] },
  nbo: { label: 'Nairobi, Kenya', ll: [36.82, -1.29] },
  sin: { label: 'Singapore', ll: [103.82, 1.35] },
  per: { label: 'Perth, Australia', ll: [115.86, -31.95] },
};

/**
 * Companies shown as cards around the map. `left` / `top` place the card on the map stage (percent),
 * `from` is the side the card slides in from.
 * @type {{ name: string, city: string, logo: keyof typeof LOGOS, loc: keyof typeof LOCATIONS, left: number, top: number, from: 'left' | 'right' | 'top' | 'bottom' }[]}
 */
export const COMPANIES = [
  { name: 'Tenaro Global USA LLC', city: 'Jacksonville, United States', logo: 'tenaro', loc: 'jax', left: 3.4, top: 10.8, from: 'left' },
  { name: 'Tenaro Global UG', city: 'Frankfurt, Germany', logo: 'tenaro', loc: 'fra', left: 29.2, top: 5.6, from: 'top' },
  { name: 'Grandspan Engineering & Projects Limited', city: 'London, United Kingdom', logo: 'grandspan', loc: 'lon', left: 54, top: 4.7, from: 'top' },
  { name: 'Fusion Global EPC Pte Ltd', city: 'Singapore', logo: 'fusion', loc: 'sin', left: 78.8, top: 15.4, from: 'right' },
  { name: 'Stratech', city: 'Guatemala City, Guatemala', logo: 'stratech', loc: 'gua', left: 2.2, top: 44.8, from: 'left' },
  { name: 'Tekno Vyote Engineering Solutions Limited', city: 'Nairobi, Kenya', logo: 'tekno', loc: 'nbo', left: 80.3, top: 40.7, from: 'right' },
  { name: 'Tenaro Global Brazil', city: 'Brazil', logo: 'tenaro', loc: 'sao', left: 2.6, top: 69.9, from: 'left' },
  { name: 'Stochos Engineering & Projects Ltd', city: 'Accra, Ghana', logo: 'stochos', loc: 'acc', left: 35.2, top: 67.6, from: 'bottom' },
  { name: 'Tenaro Global LLC', city: 'Dubai, UAE', logo: 'tenaro', loc: 'dxb', left: 53, top: 73.6, from: 'bottom' },
  { name: 'Tenaro Global Canada', city: 'Canada', logo: 'tenaro', loc: 'tor', left: 19.6, top: 78.5, from: 'bottom' }, // live page: top 82 (moved up so the card isn't clipped)
  { name: 'Apex Projects & Services', city: 'Perth, Australia', logo: 'apex', loc: 'per', left: 81, top: 63.6, from: 'right' },
];
