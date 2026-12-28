// Pages for the Tenaro companies abroad, one per entry, at /our-global-presence/<slug>.
// Each page: a photo of the country's industry, the establishment and purpose text (no heading),
// Business Activities, Key Industry Focus and Company Information.
// Text (country, introduction, activities, sectors): companies.<slug> in src/i18n/pages/<lang>.js.
// To add a country, add an entry here, its two photos in public/images/companies/, its text in every
// language in src/i18n/pages/, `meta.<metaId>.title` / `.description` in every src/i18n/<lang>.js,
// `page: '<slug>'` on its entry in globalPresence.js, and the photo credits in photoCredits.js.
import { publicUrl } from './site';

/**
 * @typedef {'oem' | 'heavy' | 'power' | 'oilGas' | 'chemicals' | 'wasteEnergy' | 'machinery'
 *   | 'civil' | 'construction' | 'renewable' | 'water' | 'process' | 'environment' | 'automation' | 'maintenance'} SectorIcon
 * @typedef {Object} CompanyPage
 * @property {string} name
 * @property {string} metaId        Key under meta.* in src/i18n for the browser title and description.
 * @property {string} hero          Banner photo: the country's industry.
 * @property {string} [heroPosition] Part of the banner photo to keep in view (CSS background-position).
 * @property {string} photo         Photo beside the text.
 * @property {SectorIcon[]} sectorIcons  Icons of the Key Industry Focus list, in the order of the text.
 * @property {{ address: string[], email: string }} contact  address: one string per line; empty hides the address.
 */

/** @type {Record<string, CompanyPage>} */
export const COMPANY_PAGES = {
  usa: {
    name: 'Tenaro Global USA LLC',
    metaId: 'companyUsa',
    hero: publicUrl('/images/companies/usa-jacksonville-skyline.jpg'),
    photo: publicUrl('/images/companies/usa-jea-northside.jpg'),
    sectorIcons: ['oem', 'heavy', 'power', 'oilGas', 'chemicals', 'wasteEnergy', 'machinery'],
    contact: {
      address: ['12469 Shady Bridge Trail', 'Jacksonville, FL 32258, United States'],
      email: 'info.usa@tenaroglobal.com',
    },
  },
  canada: {
    name: 'Tenaro Global Canada Inc',
    metaId: 'companyCanada',
    hero: publicUrl('/images/companies/canada-toronto.jpg'),
    photo: publicUrl('/images/companies/canada-hamilton-steel.jpg'),
    sectorIcons: ['civil', 'construction', 'power', 'heavy', 'renewable', 'water', 'process'],
    contact: {
      address: ['30 Olde Town Rd', 'Brampton, ON L6X 4T9, Canada'],
      email: 'info.canada@tenaroglobal.com',
    },
  },
  germany: {
    name: 'Tenaro Global UG',
    metaId: 'companyGermany',
    hero: publicUrl('/images/companies/germany-frankfurt.jpg'),
    heroPosition: 'center 25%',
    photo: publicUrl('/images/companies/germany-basf-ludwigshafen.jpg'),
    sectorIcons: ['machinery', 'heavy', 'environment', 'wasteEnergy', 'power', 'automation', 'chemicals'],
    contact: {
      address: ['Berlinerstr. 300b (c/o REGUS)', '63065 Offenbach, Germany'],
      email: 'info.germany@tenaroglobal.com',
    },
  },
  uae: {
    name: 'Tenaro Global UAE LLC',
    metaId: 'companyUae',
    hero: publicUrl('/images/companies/uae-dubai.jpg'),
    photo: publicUrl('/images/companies/uae-ruwais-refinery.jpg'),
    sectorIcons: ['oilGas', 'chemicals', 'power', 'construction', 'heavy', 'water', 'maintenance'],
    contact: {
      address: [],
      email: 'info.uae@tenaroglobal.com',
    },
  },
};

export const companyPath = (slug) => `/our-global-presence/${slug}`;
