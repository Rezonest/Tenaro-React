// Inline SVG icons, so the project needs no icon library.
// Line icons are drawn on a 24px grid with a 1.75 stroke; brand marks are filled.

const Line = ({ size = 22, children, strokeWidth = 1.75, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
);

const make = (paths, extra) => (p) => (
  <Line {...p}>
    {paths.split('|').filter(Boolean).map((d) => (
      <path key={d} d={d} />
    ))}
    {extra}
  </Line>
);

export const ArrowRight = make('M5 12h14|M13 6l6 6-6 6');
export const ArrowUpRight = make('M7 17 17 7|M8 7h9v9');
export const ArrowUp = make('M12 19V5|M6 11l6-6 6 6');
export const Check = make('M20 6 9 17l-5-5');
export const CheckCircle = make('M8.5 12.5l2.5 2.5 4.5-5', <circle cx="12" cy="12" r="9.25" />);
export const ChevronDown = make('m6 9 6 6 6-6');
export const ChevronLeft = make('m15 18-6-6 6-6');
export const ChevronRight = make('m9 18 6-6-6-6');
export const MenuIcon = make('M3 6h18|M3 12h18|M3 18h18');
export const CloseIcon = make('M18 6 6 18|M6 6l12 12');
export const PhoneIcon = make(
  'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z'
);
export const MailIcon = make('m22 7-10 6L2 7', <rect x="2" y="4" width="20" height="16" rx="2" />);
export const MapPin = make('M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z', <circle cx="12" cy="10" r="3" />);
export const Clock = make('M12 6v6l4 2', <circle cx="12" cy="12" r="10" />);
export const Download = make('M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4|M7 10l5 5 5-5|M12 15V3');
export const Send = make('m22 2-7 20-4-9-9-4Z|M22 2 11 13');
export const Globe = make(
  'M2 12h20|M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
  <circle cx="12" cy="12" r="10" />
);
export const Zap = make('M13 2 3 14h9l-1 8 10-12h-9l1-8z');
export const Target = make('', (
  <>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </>
));
export const Landmark = make('M3 22h18|M6 18v-7|M10 18v-7|M14 18v-7|M18 18v-7|M12 2l9 5H3z');
export const ShieldCheck = make('M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z|m9 12 2 2 4-4');
export const Wrench = make(
  'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z'
);
export const Layers = make('M12 2 2 7l10 5 10-5-10-5z|m2 17 10 5 10-5|m2 12 10 5 10-5');
export const HardHat = make(
  'M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z|M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5|M4 15v-3a6 6 0 0 1 6-6|M14 6a6 6 0 0 1 6 6v3'
);
export const Package = make(
  'M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z|M3.3 7 12 12l8.7-5|M12 22V12'
);
export const Ship = make(
  'M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1|M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76|M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6|M12 10v4|M12 2v3'
);
export const TrendingUp = make('M22 7l-8.5 8.5-5-5L2 17|M16 7h6v6');
export const Users = make(
  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2|M22 21v-2a4 4 0 0 0-3-3.87|M16 3.13a4 4 0 0 1 0 7.75',
  <circle cx="9" cy="7" r="4" />
);
export const LinkIcon = make(
  'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71|M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'
);
export const Refresh = make('M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8|M21 3v5h-5');
export const GradCap = make('M22 10 12 5 2 10l10 5 10-5z|M6 12v5c3 3 9 3 12 0v-5');
export const Factory = make(
  'M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z|M17 18h1|M12 18h1|M7 18h1'
);
export const Leaf = make(
  'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z|M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12'
);
export const Droplet = make('M12 2.7c-3.3 4.6-6 8-6 11.3a6 6 0 0 0 12 0c0-3.3-2.7-6.7-6-11.3z');
export const Atom = make('', (
  <>
    <circle cx="12" cy="12" r="1" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" />
  </>
));
export const Sun = make('M12 2v2|M12 20v2|m4.93 4.93 1.41 1.41|m17.66 17.66 1.41 1.41|M2 12h2|M20 12h2|m6.34 17.66-1.41 1.41|m19.07 4.93-1.41 1.41', (
  <circle cx="12" cy="12" r="4" />
));
export const Flame = make(
  'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z'
);
export const Search = make('m21 21-4.3-4.3', <circle cx="11" cy="11" r="8" />);
export const ClipboardCheck = make(
  'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2|m9 14 2 2 4-4',
  <rect x="8" y="2" width="8" height="4" rx="1" />
);
export const Award = make('M15.48 12.89 17 22l-5-3-5 3 1.52-9.11', <circle cx="12" cy="8" r="6" />);
export const Briefcase = make('M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16', <rect x="2" y="7" width="20" height="14" rx="2" />);
export const Coins = make('M18.09 10.37A6 6 0 1 1 10.34 18|M7 6h1v4|m16.71 13.88.7.71-2.82 2.82', <circle cx="8" cy="8" r="6" />);
export const Scale = make('M12 3v18|M5 7h14|M3 13l3-6 3 6a3 3 0 0 1-6 0z|M15 13l3-6 3 6a3 3 0 0 1-6 0z|M8 21h8');
export const Compass = make('m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z', <circle cx="12" cy="12" r="10" />);
export const Truck = make(
  'M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2|M15 18H9|M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14',
  <>
    <circle cx="17" cy="18" r="2" />
    <circle cx="7" cy="18" r="2" />
  </>
);
export const Lightbulb = make('M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5|M9 18h6|M10 22h4');
export const ZoomIn = make('m21 21-4.3-4.3|M11 8v6|M8 11h6', <circle cx="11" cy="11" r="8" />);
export const FileText = make('M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z|M14 3v5h5|M9 13h6|M9 17h6');
export const MessageIcon = make('M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z');

export const QuoteMark = ({ size = 40, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="currentColor" aria-hidden="true" {...rest}>
    <path d="M10 38c-3.3 0-6-2.7-6-6V24c0-8.8 5.4-14.6 13.6-16l1.4 4c-4.8 1.5-7.4 5-7.6 9H18v17h-8zm22 0c-3.3 0-6-2.7-6-6V24c0-8.8 5.4-14.6 13.6-16l1.4 4c-4.8 1.5-7.4 5-7.6 9H40v17h-8z" />
  </svg>
);

const Brand = ({ d, viewBox = '0 0 512 512', size = 16, ...rest }) => (
  <svg width={size} height={size} viewBox={viewBox} fill="currentColor" aria-hidden="true" {...rest}>
    <path d={d} />
  </svg>
);

export const LinkedinIcon = (p) => (
  <Brand {...p} viewBox="0 0 448 512" d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
);

export const XIcon = (p) => (
  <Brand {...p} d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
);

export const InstagramIcon = (p) => (
  <Brand {...p} viewBox="0 0 448 512" d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
);

export const FacebookIcon = (p) => (
  <Brand {...p} d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z" />
);

export const SOCIAL_ICONS = {
  Linkedin: LinkedinIcon,
  'X-twitter': XIcon,
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
};
