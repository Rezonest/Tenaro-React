import { publicUrl } from './site';

// Third-party photos used on the site, with the credit their licence requires.
// Shown on the Disclaimer page under "Photo credits". All were resized and cropped for the site.
// CC BY and CC BY-SA photos must keep this credit wherever they are used; CC0 photos need none but are listed for the record.

const LICENCES = {
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
};

/**
 * @typedef {Object} PhotoCredit
 * @property {string} file     Path on the site.
 * @property {{ sector: string } | { company: string, part: 'banner' | 'bannerMirrored' | 'photo' }} usedFor
 *   Where the photo appears: a Home sector card (home.sectors.<sector>) or a company page.
 * @property {string} title    Title of the original work.
 * @property {string} [author] Photographer, when known.
 * @property {string} source   Page of the original work.
 * @property {keyof typeof LICENCES} licence
 */

/** @type {(PhotoCredit & { licenceUrl: string })[]} */
export const PHOTO_CREDITS = [
  {
    file: publicUrl('/images/sectors/thermal-power.jpg'),
    usedFor: { sector: 'thermal' },
    title: 'ChubuElectricPower Hekinan thermal power plant',
    author: 'Jihara19',
    source: 'https://commons.wikimedia.org/w/index.php?curid=30145095',
    licence: 'CC BY-SA 3.0',
  },
  {
    file: publicUrl('/images/sectors/waste-to-energy.jpg'),
    usedFor: { sector: 'wte' },
    title: 'Javelin Park Energy From Waste Facility',
    author: 'Anthony Parkes',
    source: 'https://commons.wikimedia.org/w/index.php?curid=148178091',
    licence: 'CC BY-SA 2.0',
  },
  {
    file: publicUrl('/images/sectors/sugar-ethanol.jpg'),
    usedFor: { sector: 'sugar' },
    title: 'Slutsk sugar refinery silo',
    author: 'Wizardist',
    source: 'https://commons.wikimedia.org/w/index.php?curid=11014286',
    licence: 'CC BY-SA 3.0',
  },
  {
    file: publicUrl('/images/sectors/chemicals.jpg'),
    usedFor: { sector: 'chem' },
    title: 'Factory structure',
    source: 'https://www.rawpixel.com/image/6037545/factory-structure-free-public-domain-cc0-photo',
    licence: 'CC0',
  },
  {
    file: publicUrl('/images/sectors/heavy-engineering.jpg'),
    usedFor: { sector: 'heavy' },
    title: 'Gerdau St. Paul Steel Mill',
    source: 'https://www.rawpixel.com/image/5964902/gerdau-st-paul-steel-mill-minnesota',
    licence: 'CC0',
  },
  {
    file: publicUrl('/images/sectors/air-pollution-control.jpg'),
    usedFor: { sector: 'apc' },
    title: 'Electrostatic precipitator in Gdansk',
    author: 'LukaszKatlewa',
    source: 'https://commons.wikimedia.org/w/index.php?curid=30413879',
    licence: 'CC BY-SA 3.0',
  },
  {
    file: publicUrl('/images/sectors/water-wastewater.jpg'),
    usedFor: { sector: 'water' },
    title: 'Secondary settling tank, Prague Central Wastewater Treatment',
    author: 'Pavel Hrdlička',
    source: 'https://commons.wikimedia.org/w/index.php?curid=122194812',
    licence: 'CC BY-SA 4.0',
  },
  {
    file: publicUrl('/images/sectors/nuclear-defense.jpg'),
    usedFor: { sector: 'nuclear' },
    title: 'Power plant',
    source: 'https://www.rawpixel.com/image/5925350/photo-image-public-domain-free-building',
    licence: 'CC0',
  },
  {
    file: publicUrl('/images/companies/usa-jacksonville-skyline.jpg'),
    usedFor: { company: 'Tenaro Global USA LLC', part: 'banner' },
    title: 'Skyline of Jacksonville FL, South view 20160706 1',
    author: 'Daniel Vorndran (DXR)',
    source: 'https://commons.wikimedia.org/wiki/File:Skyline_of_Jacksonville_FL,_South_view_20160706_1.jpg',
    licence: 'CC BY-SA 4.0',
  },
  {
    file: publicUrl('/images/companies/usa-jea-northside.jpg'),
    usedFor: { company: 'Tenaro Global USA LLC', part: 'photo' },
    title: 'JEA Northside Generating Station',
    author: 'Quintin Soloviev',
    source: 'https://commons.wikimedia.org/wiki/File:JEA_Northside_Generating_Station.jpg',
    licence: 'CC BY 4.0',
  },
  {
    file: publicUrl('/images/companies/canada-toronto.jpg'),
    usedFor: { company: 'Tenaro Global Canada Inc', part: 'banner' },
    title: 'Toronto skyline at dusk (panorama)',
    author: 'Martin St-Amant (S23678)',
    source: 'https://commons.wikimedia.org/wiki/File:122_-_Toronto_-_Septembre_2009.jpg',
    licence: 'CC BY-SA 3.0',
  },
  {
    file: publicUrl('/images/companies/canada-hamilton-steel.jpg'),
    usedFor: { company: 'Tenaro Global Canada Inc', part: 'photo' },
    title: 'Steel Mill in Hamilton, Ontario 03',
    author: 'K2HWY',
    source: 'https://commons.wikimedia.org/wiki/File:Steel_Mill_in_Hamilton,_Ontario_03.jpg',
    licence: 'CC BY 4.0',
  },
  {
    file: publicUrl('/images/companies/germany-frankfurt.jpg'),
    usedFor: { company: 'Tenaro Global UG', part: 'banner' },
    title: 'Frankfurt Skyline 2026',
    author: 'Jörg Braukmann',
    source: 'https://commons.wikimedia.org/wiki/File:Frankfurt_Skyline_2026.jpg',
    licence: 'CC BY-SA 4.0',
  },
  {
    file: publicUrl('/images/companies/germany-basf-ludwigshafen.jpg'),
    usedFor: { company: 'Tenaro Global UG', part: 'photo' },
    title: 'BASF steam cracker, Ludwigshafen',
    author: 'Rolf Kickuth',
    source: 'https://commons.wikimedia.org/wiki/File:LudwigshafenBASFsteamcracker2-2020-09-22-17-07-33.jpg',
    licence: 'CC BY-SA 4.0',
  },
  {
    file: publicUrl('/images/companies/uae-dubai.jpg'),
    usedFor: { company: 'Tenaro Global UAE LLC', part: 'bannerMirrored' },
    title: 'Dubai Skyline',
    author: 'martin.mutch',
    source: 'https://commons.wikimedia.org/wiki/File:Dubai_Skyline_(25500263365).jpg',
    licence: 'CC BY 2.0',
  },
  {
    file: publicUrl('/images/companies/uae-ruwais-refinery.jpg'),
    usedFor: { company: 'Tenaro Global UAE LLC', part: 'photo' },
    title: 'ADNOC Refining Ruwais Site-96',
    author: 'Rickmaj',
    source: 'https://commons.wikimedia.org/wiki/File:ADNOC_Refining_Ruwais_Site-96.jpg',
    licence: 'CC BY-SA 4.0',
  },
].map((c) => ({ ...c, licenceUrl: LICENCES[c.licence] }));
