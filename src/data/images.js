// Every WordPress media file the site uses. Copies live in public/images/ under their original file name:
// img('2026/04/Hero.png') -> '/images/Hero.png' (see src/data/site.js).
// To re-download: node scripts/images.mjs --download   ·   To check: node scripts/images.mjs --check
// Plain data so the Node script can import it: keep it free of Vite-only syntax.

export const UPLOADS = 'https://tenaroglobal.com/wp-content/uploads';

export const IMAGE_PATHS = [
  '2026/04/1.jpeg',
  '2026/04/2.png',
  '2026/04/3-1.png',
  '2026/04/3.jpeg',
  '2026/04/4.jpeg',
  '2026/04/Gemini_Generated_Image_xd09c7xd09c7xd09.jpg',
  '2026/04/Hero.png',
  '2026/04/Untitled-design-13.png',
  '2026/04/Untitled-design-15.png',
  '2026/04/a.jpg',
  '2026/04/ab-1.png',
  '2026/04/b.jpg',
  '2026/04/c3.jpg',
  '2026/04/c5.jpg',
  '2026/04/carrer-1.png',
  '2026/04/cropped-fav.png',
  '2026/04/i3.png',
  '2026/04/ps1-1.png',
  '2026/04/serv-5-1.png',
  '2026/06/SCAN-TENARO-GLOBAL-EPC-PRIVATE-LIMITED-EMS-1.png',
  '2026/06/SCAN-TENARO-GLOBAL-EPC-PRIVATE-LIMITED-OHSMS-1.png',
  '2026/06/SCAN-TENARO-GLOBAL-EPC-PRIVATE-LIMITED-QMS-1.png',
  '2026/06/legacy-bg.png',
  '2026/11/apex.png',
  '2026/11/fusion.png',
  '2026/11/grandspan.png',
  '2026/11/stochos.png',
  '2026/11/tekno.png',
  '2026/11/stratech.png',
  '2026/11/tenaro.png',
];
