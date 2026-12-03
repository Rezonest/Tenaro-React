// Markets shown on the Global Presence map, the region panels, and the Contact form.
// Visible names come from src/i18n (map.country.<code>, map.region.<id>);
// `name` / `label` keep the English originals (used as stable ids and in enquiry emails).

/** Head office position on the map. */
export const HQ = { code: 'IN', name: 'Pune, India', lon: 73.82, lat: 18.61 };

/**
 * @typedef {Object} Place
 * @property {string} code   ISO 3166-1 alpha-2 code (translation key map.country.<code>).
 * @property {string} name   English name; also the stable id for hover/selection state.
 * @property {number} lon
 * @property {number} lat
 * @property {string} [note] Partner company at this location (a proper name, not translated).
 */

/**
 * Highlighted countries carried over from the live site, plus the international partner locations.
 * @type {{ id: 'me' | 'af' | 'am' | 'ap', label: string, places: Place[] }[]}
 */
export const REGIONS = [
  {
    id: 'me',
    label: 'Middle East',
    places: [
      { code: 'SA', name: 'Saudi Arabia', lon: 46.7, lat: 24.7 },
      { code: 'AE', name: 'United Arab Emirates', lon: 55.3, lat: 25.2 },
      { code: 'OM', name: 'Oman', lon: 58.4, lat: 23.6 },
      { code: 'YE', name: 'Yemen', lon: 44.2, lat: 15.4 },
    ],
  },
  {
    id: 'af',
    label: 'Africa',
    places: [
      { code: 'NG', name: 'Nigeria', lon: 3.4, lat: 6.5 },
      { code: 'ET', name: 'Ethiopia', lon: 38.7, lat: 9.0 },
      { code: 'KE', name: 'Kenya', lon: 36.8, lat: -1.3 },
      { code: 'TZ', name: 'Tanzania', lon: 39.3, lat: -6.8 },
      { code: 'MW', name: 'Malawi', lon: 33.8, lat: -14.0 },
      { code: 'ZM', name: 'Zambia', lon: 28.3, lat: -15.4 },
      { code: 'ZA', name: 'South Africa', lon: 28.0, lat: -26.2 },
    ],
  },
  {
    id: 'am',
    label: 'Americas',
    places: [{ code: 'US', name: 'United States', lon: -95.4, lat: 29.8 }],
  },
  {
    id: 'ap',
    label: 'Asia-Pacific',
    places: [
      { code: 'SG', name: 'Singapore', note: 'Fusion EPC Global Pte Ltd', lon: 103.8, lat: 1.35 },
      { code: 'AU', name: 'Australia', note: 'Apex Projects & Services Pty Ltd', lon: 151.2, lat: -33.9 },
    ],
  },
];

/** Region ids covered by the zoomed "India–Middle East–Africa" map view. */
export const REGIONAL_VIEW_REGIONS = ['me', 'af'];

/** Bounds of the zoomed map view, in degrees. */
export const REGIONAL_VIEW_BOUNDS = { west: -20, east: 92, north: 40, south: -37 };

/** Regions a visitor can pick on the Contact form ('in' and 'other' are not map regions). */
export const CONTACT_REGIONS = [
  ...REGIONS.map((r) => ({ id: r.id, label: r.label, key: `map.region.${r.id}` })),
  { id: 'in', label: 'India', key: 'contact.region.in' },
  { id: 'other', label: 'Other / not sure', key: 'contact.region.other' },
];
