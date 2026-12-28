// Markets shown on the Global Presence map, the region panels, and the Contact form.
// Visible names come from src/i18n (map.country.<code>, map.region.<id>);
// `name` / `label` keep the English originals (used as stable ids and in enquiry emails).

/** Head office position on the map. */
export const HQ = { code: 'IN', name: 'Pune, India', lon: 73.82, lat: 18.61 };

/**
 * @typedef {Object} Place
 * @property {string} code   ISO 3166-1 alpha-2 code (translation key map.country.<code>).
 * @property {string} name   English "City, Country" name; also the stable id for hover/selection state.
 * @property {string} [city] City shown before the country name (translated by cities.<city> in src/i18n/pages). Omit for city-states.
 * @property {number} lon
 * @property {number} lat
 * @property {'office' | 'partner'} kind  A Tenaro Global office, or a partner company's office.
 * @property {string} note   Company at this location (a proper name, not translated).
 */

/**
 * The Tenaro Global network: Tenaro offices and partner hubs, as shown in the DEC 2026 company profile.
 * Listed west to east within each region; the map also draws its routes west to east.
 * @type {{ id: 'am' | 'eu' | 'me' | 'af' | 'ap', label: string, places: Place[] }[]}
 */
export const REGIONS = [
  {
    id: 'am',
    label: 'Americas',
    places: [
      { code: 'GT', name: 'Guatemala City, Guatemala', city: 'Guatemala City', lon: -90.51, lat: 14.63, kind: 'partner', note: 'Stratech' },
      { code: 'US', name: 'Jacksonville, United States', city: 'Jacksonville', lon: -81.66, lat: 30.33, kind: 'office', note: 'Tenaro Global USA LLC' },
      { code: 'CA', name: 'Toronto, Canada', city: 'Toronto', lon: -79.38, lat: 43.65, kind: 'office', note: 'Tenaro Global Canada Inc' },
      { code: 'BR', name: 'Brasília, Brazil', city: 'Brasília', lon: -47.88, lat: -15.79, kind: 'office', note: 'Tenaro Global Brazil' },
    ],
  },
  {
    id: 'eu',
    label: 'Europe',
    places: [
      { code: 'GB', name: 'London, United Kingdom', city: 'London', lon: -0.13, lat: 51.51, kind: 'partner', note: 'Grandspan Engineering ＆ Projects Limited' },
      { code: 'DE', name: 'Frankfurt, Germany', city: 'Frankfurt', lon: 8.68, lat: 50.11, kind: 'office', note: 'Tenaro Global UG' },
    ],
  },
  {
    id: 'me',
    label: 'Middle East',
    places: [
      { code: 'AE', name: 'Dubai, United Arab Emirates', city: 'Dubai', lon: 55.27, lat: 25.2, kind: 'office', note: 'Tenaro Global LLC' },
    ],
  },
  {
    id: 'af',
    label: 'Africa',
    places: [
      { code: 'GH', name: 'Accra, Ghana', city: 'Accra', lon: -0.19, lat: 5.6, kind: 'partner', note: 'Stochos Engineering ＆ Projects Ltd' },
      { code: 'KE', name: 'Nairobi, Kenya', city: 'Nairobi', lon: 36.82, lat: -1.29, kind: 'partner', note: 'Tekno Vyote Engineering Solutions Limited' },
    ],
  },
  {
    id: 'ap',
    label: 'Asia-Pacific',
    places: [
      { code: 'SG', name: 'Singapore', lon: 103.82, lat: 1.35, kind: 'partner', note: 'Fusion EPC Global Pte Ltd' },
      { code: 'AU', name: 'Perth, Australia', city: 'Perth', lon: 115.86, lat: -31.95, kind: 'partner', note: 'Apex Projects ＆ Services' },
    ],
  },
];

/** Region ids covered by the zoomed "Europe, Africa & India" map view on phones. */
export const REGIONAL_VIEW_REGIONS = ['eu', 'me', 'af'];

/** Bounds of the zoomed map view, in degrees. */
export const REGIONAL_VIEW_BOUNDS = { west: -20, east: 92, north: 60, south: -12 };

/** Regions a visitor can pick on the Contact form ('in' and 'other' are not map regions). */
export const CONTACT_REGIONS = [
  ...REGIONS.map((r) => ({ id: r.id, label: r.label, key: `map.region.${r.id}` })),
  { id: 'in', label: 'India', key: 'contact.region.in' },
  { id: 'other', label: 'Other / not sure', key: 'contact.region.other' },
];
