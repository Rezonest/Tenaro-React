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
 * @property {string} usedFor  Where the photo appears.
 * @property {string} title    Title of the original work.
 * @property {string} [author] Photographer, when known.
 * @property {string} source   Page of the original work.
 * @property {keyof typeof LICENCES} licence
 */

/** @type {(PhotoCredit & { licenceUrl: string })[]} */
export const PHOTO_CREDITS = [
  {
    file: publicUrl('/images/sectors/thermal-power.jpg'),
    usedFor: 'Home — Thermal ＆ Captive Power Generation',
    title: 'ChubuElectricPower Hekinan thermal power plant',
    author: 'Jihara19',
    source: 'https://commons.wikimedia.org/w/index.php?curid=30145095',
    licence: 'CC BY-SA 3.0',
  },
  {
    file: publicUrl('/images/sectors/waste-to-energy.jpg'),
    usedFor: 'Home — Waste-to-Energy ＆ Biomass',
    title: 'Javelin Park Energy From Waste Facility',
    author: 'Anthony Parkes',
    source: 'https://commons.wikimedia.org/w/index.php?curid=148178091',
    licence: 'CC BY-SA 2.0',
  },
  {
    file: publicUrl('/images/sectors/sugar-ethanol.jpg'),
    usedFor: 'Home — Sugar Mills ＆ Ethanol Distilleries',
    title: 'Slutsk sugar refinery silo',
    author: 'Wizardist',
    source: 'https://commons.wikimedia.org/w/index.php?curid=11014286',
    licence: 'CC BY-SA 3.0',
  },
  {
    file: publicUrl('/images/sectors/chemicals.jpg'),
    usedFor: 'Home — Chemicals ＆ Petrochemicals',
    title: 'Factory structure',
    source: 'https://www.rawpixel.com/image/6037545/factory-structure-free-public-domain-cc0-photo',
    licence: 'CC0',
  },
  {
    file: publicUrl('/images/sectors/heavy-engineering.jpg'),
    usedFor: 'Home — Heavy Engineering ＆ Metals',
    title: 'Gerdau St. Paul Steel Mill',
    source: 'https://www.rawpixel.com/image/5964902/gerdau-st-paul-steel-mill-minnesota',
    licence: 'CC0',
  },
  {
    file: publicUrl('/images/sectors/air-pollution-control.jpg'),
    usedFor: 'Home — Environmental Air Pollution Control',
    title: 'Electrostatic precipitator in Gdansk',
    author: 'LukaszKatlewa',
    source: 'https://commons.wikimedia.org/w/index.php?curid=30413879',
    licence: 'CC BY-SA 3.0',
  },
  {
    file: publicUrl('/images/sectors/water-wastewater.jpg'),
    usedFor: 'Home — Industrial Water ＆ Wastewater Infrastructure',
    title: 'Secondary settling tank, Prague Central Wastewater Treatment',
    author: 'Pavel Hrdlička',
    source: 'https://commons.wikimedia.org/w/index.php?curid=122194812',
    licence: 'CC BY-SA 4.0',
  },
  {
    file: publicUrl('/images/sectors/nuclear-defense.jpg'),
    usedFor: 'Home — Nuclear ＆ Defense Utilities',
    title: 'Power plant',
    source: 'https://www.rawpixel.com/image/5925350/photo-image-public-domain-free-building',
    licence: 'CC0',
  },
  {
    file: publicUrl('/images/companies/usa-jacksonville-skyline.jpg'),
    usedFor: 'Tenaro Global USA LLC — banner',
    title: 'Skyline of Jacksonville FL, South view 20160706 1',
    author: 'Daniel Vorndran (DXR)',
    source: 'https://commons.wikimedia.org/wiki/File:Skyline_of_Jacksonville_FL,_South_view_20160706_1.jpg',
    licence: 'CC BY-SA 4.0',
  },
  {
    file: publicUrl('/images/companies/usa-jea-northside.jpg'),
    usedFor: 'Tenaro Global USA LLC — photo',
    title: 'JEA Northside Generating Station',
    author: 'Quintin Soloviev',
    source: 'https://commons.wikimedia.org/wiki/File:JEA_Northside_Generating_Station.jpg',
    licence: 'CC BY 4.0',
  },
  {
    file: publicUrl('/images/companies/canada-toronto.jpg'),
    usedFor: 'Tenaro Global Canada Inc — banner',
    title: 'Toronto skyline at dusk (panorama)',
    author: 'Martin St-Amant (S23678)',
    source: 'https://commons.wikimedia.org/wiki/File:122_-_Toronto_-_Septembre_2009.jpg',
    licence: 'CC BY-SA 3.0',
  },
  {
    file: publicUrl('/images/companies/canada-hamilton-steel.jpg'),
    usedFor: 'Tenaro Global Canada Inc — photo',
    title: 'Steel Mill in Hamilton, Ontario 03',
    author: 'K2HWY',
    source: 'https://commons.wikimedia.org/wiki/File:Steel_Mill_in_Hamilton,_Ontario_03.jpg',
    licence: 'CC BY 4.0',
  },
  {
    file: publicUrl('/images/companies/germany-frankfurt.jpg'),
    usedFor: 'Tenaro Global UG — banner',
    title: 'Frankfurt Skyline 2026',
    author: 'Jörg Braukmann',
    source: 'https://commons.wikimedia.org/wiki/File:Frankfurt_Skyline_2026.jpg',
    licence: 'CC BY-SA 4.0',
  },
  {
    file: publicUrl('/images/companies/germany-basf-ludwigshafen.jpg'),
    usedFor: 'Tenaro Global UG — photo',
    title: 'BASF steam cracker, Ludwigshafen',
    author: 'Rolf Kickuth',
    source: 'https://commons.wikimedia.org/wiki/File:LudwigshafenBASFsteamcracker2-2020-09-22-17-07-33.jpg',
    licence: 'CC BY-SA 4.0',
  },
  {
    file: publicUrl('/images/companies/uae-dubai.jpg'),
    usedFor: 'Tenaro Global UAE LLC — banner (mirrored)',
    title: 'Dubai Skyline',
    author: 'martin.mutch',
    source: 'https://commons.wikimedia.org/wiki/File:Dubai_Skyline_(25500263365).jpg',
    licence: 'CC BY 2.0',
  },
  {
    file: publicUrl('/images/companies/uae-ruwais-refinery.jpg'),
    usedFor: 'Tenaro Global UAE LLC — photo',
    title: 'ADNOC Refining Ruwais Site-96',
    author: 'Rickmaj',
    source: 'https://commons.wikimedia.org/wiki/File:ADNOC_Refining_Ruwais_Site-96.jpg',
    licence: 'CC BY-SA 4.0',
  },
].map((c) => ({ ...c, licenceUrl: LICENCES[c.licence] }));
