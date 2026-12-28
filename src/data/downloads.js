import { publicUrl } from './site';

/**
 * Documents offered on the Contact page ("Downloads"). The header's Brochure button and the
 * call-to-action band link to /contact#downloads. Each card shows the cover and the title only.
 *
 * To add a document: put the PDF in public/downloads/ and its cover (first page, ~480×680) in
 * public/downloads/covers/, then add an entry below
 * and its title under downloads.docs.<id> in every file of src/i18n/pages/.
 *
 * @typedef {Object} Download
 * @property {string} id
 * @property {string} file   Path of the PDF on the site.
 * @property {string} cover  Cover image path.
 */

/** @type {Download[]} */
export const DOWNLOADS = [
  {
    id: 'master-brochure',
    file: publicUrl('/downloads/Tenaro-Master-Brochure-2026.pdf'),
    cover: publicUrl('/downloads/covers/Tenaro-Master-Brochure-2026.jpg'),
  },
  {
    id: 'complete-profile',
    file: publicUrl('/downloads/Tenaro-Complete-Profile-Dec-2026.pdf'),
    cover: publicUrl('/downloads/covers/Tenaro-Complete-Profile-Dec-2026.jpg'),
  },
  {
    id: 'industrial-supply',
    file: publicUrl('/downloads/Industrial-Supply-Solutions.pdf'),
    cover: publicUrl('/downloads/covers/Industrial-Supply-Solutions.jpg'),
  },
  {
    id: 'supply-solutions',
    file: publicUrl('/downloads/Supply-Solutions.pdf'),
    cover: publicUrl('/downloads/covers/Supply-Solutions.jpg'),
  },
  {
    id: 'sugar-distillery',
    file: publicUrl('/downloads/Sugar-Distillery-Plant-Solutions.pdf'),
    cover: publicUrl('/downloads/covers/Sugar-Distillery-Plant-Solutions.jpg'),
  },
];
