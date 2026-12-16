import { publicUrl } from './site';

// Third-party photos used on the site, with the credit their licence requires.
// Shown on the Disclaimer page under "Photo credits". All were resized and cropped for the site.
// CC BY-SA photos must keep this credit wherever they are used; CC0 photos need none but are listed for the record.

const LICENCES = {
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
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
    usedFor: 'Home — Thermal & Captive Power Generation',
    title: 'ChubuElectricPower Hekinan thermal power plant',
    author: 'Jihara19',
    source: 'https://commons.wikimedia.org/w/index.php?curid=30145095',
    licence: 'CC BY-SA 3.0',
  },
  {
    file: publicUrl('/images/sectors/waste-to-energy.jpg'),
    usedFor: 'Home — Waste-to-Energy & Biomass',
    title: 'Javelin Park Energy From Waste Facility',
    author: 'Anthony Parkes',
    source: 'https://commons.wikimedia.org/w/index.php?curid=148178091',
    licence: 'CC BY-SA 2.0',
  },
  {
    file: publicUrl('/images/sectors/sugar-ethanol.jpg'),
    usedFor: 'Home — Sugar Mills & Ethanol Distilleries',
    title: 'Slutsk sugar refinery silo',
    author: 'Wizardist',
    source: 'https://commons.wikimedia.org/w/index.php?curid=11014286',
    licence: 'CC BY-SA 3.0',
  },
  {
    file: publicUrl('/images/sectors/chemicals.jpg'),
    usedFor: 'Home — Chemicals & Petrochemicals',
    title: 'Factory structure',
    source: 'https://www.rawpixel.com/image/6037545/factory-structure-free-public-domain-cc0-photo',
    licence: 'CC0',
  },
  {
    file: publicUrl('/images/sectors/heavy-engineering.jpg'),
    usedFor: 'Home — Heavy Engineering & Metals',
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
    usedFor: 'Home — Industrial Water & Wastewater Infrastructure',
    title: 'Secondary settling tank, Prague Central Wastewater Treatment',
    author: 'Pavel Hrdlička',
    source: 'https://commons.wikimedia.org/w/index.php?curid=122194812',
    licence: 'CC BY-SA 4.0',
  },
  {
    file: publicUrl('/images/sectors/nuclear-defense.jpg'),
    usedFor: 'Home — Nuclear & Defense Utilities',
    title: 'Power plant',
    source: 'https://www.rawpixel.com/image/5925350/photo-image-public-domain-free-building',
    licence: 'CC0',
  },
].map((c) => ({ ...c, licenceUrl: LICENCES[c.licence] }));
