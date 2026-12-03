// DRAFT – needs native review
// French (fr) strings. Currently a copy of en.js: translate the values, never the keys.
// Keep {placeholders} and <em>/<strong>/<span> tags intact. Missing keys fall back to English.

const fr = {
  // ---- Common ----
  'common.learnMore': 'Learn more',
  'common.submitEnquiry': 'Submit an Enquiry',
  'common.brochure': 'Brochure',
  'common.downloadBrochure': 'Download Brochure',
  'common.certifications': 'Certifications',
  'company.blurb':
    'A multi-sector Engineering, Procurement and Construction company delivering efficient project execution and strategic trade solutions across global markets.',

  // ---- Main navigation ----
  'nav.home': 'Home',
  'nav.about': 'About Us',
  'nav.products': 'Products & Solutions',
  'nav.services': 'Services',
  'nav.career': 'Career',
  'nav.contact': 'Contact us',

  // ---- About Us sub-menu ----
  'about.companyProfile': 'Company Profile',
  'about.companyProfile.note': 'Who we are and what we do',
  'about.missionVision': 'Our Mission & Vision',
  'about.missionVision.note': 'Where we are headed',
  'about.legacy': 'Our Legacy',
  'about.legacy.note': 'A strategic extension of the Dehu Group',
  'about.certifications': 'Certifications',
  'about.certifications.note': 'ISO 9001, 14001 and 45001',
  'about.partners': 'Our Partners',
  'about.partners.note': 'Our industrial ecosystem',

  // ---- Certification names (codes stay untranslated) ----
  'cert.qms': 'Quality Management System',
  'cert.ems': 'Environmental Management System',
  'cert.ohs': 'Occupational Health & Safety Management System',

  // ---- Office hours ----
  'hours.weekdays': 'Monday – Saturday: 9:00 AM – 6:00 PM',
  'hours.sunday': 'Sunday — Closed',
  'hours.timezone': 'Time Zone: IST (UTC+5:30)',
  'hours.short': 'Mon – Sat · 9:00 AM – 6:00 PM IST',

  // ---- Header ----
  'header.skipToContent': 'Skip to content',
  'header.homeLink': '{name} – Home',
  'header.primaryNav': 'Primary',
  'header.menu': 'Menu',
  'header.openMenu': 'Open menu',
  'header.closeMenu': 'Close menu',
  'header.submenu': '{label} submenu',
  'header.enquireNow': 'Enquire Now',

  // ---- Footer ----
  'footer.aboutTitle': 'About Us',
  'footer.contactTitle': 'Contact us',
  'footer.address': '{address}, India.',
  'footer.copyright': '© Copyright <strong>{name}</strong> 2026. All rights reserved.',
  'footer.disclaimer': 'Disclaimer',
  'footer.privacy': 'Privacy Policy',
  'footer.websiteBy': 'Website by',

  // ---- Closing call-to-action band (defaults) ----
  'cta.title': 'Have a project in mind?',
  'cta.text': 'Tell us about your scope. Our team will respond with a clear, execution-focused proposal.',

  // ---- Home: hero ----
  'home.hero.title': 'From concept to commissioning, with <em>speed, precision and clarity.</em>',
  'home.hero.lead':
    'A multi-sector Engineering, Procurement and Construction company delivering efficient project execution and strategic trade solutions across global markets.',
  'home.hero.ctaCapabilities': 'Explore Our Capabilities',

  // ---- Home: key facts under the hero ----
  'home.facts.est.title': 'Est. 2026',
  'home.facts.est.text': 'Backed by the Dehu Group',
  'home.facts.iso.title': 'ISO 9001 · 14001 · 45001',
  'home.facts.iso.text': 'Certified management systems',
  'home.facts.reach.title': 'India · Middle East · Africa',
  'home.facts.reach.text': 'Cross-border execution',
  'home.facts.partners.title': '23 partner companies',
  'home.facts.partners.text': 'Domestic, international & associates',

  // ---- Home: who we are ----
  'home.intro.kicker': 'Who we are',
  'home.intro.title': 'Engineering discipline, commercial intelligence.',
  'home.intro.statement':
    'Tenaro Global EPC Private Limited is a <span>multi-sector Engineering, Procurement and Construction</span> company focused on delivering efficient project execution and strategic trade solutions across global markets.',
  'home.intro.lead':
    'We combine engineering discipline with commercial intelligence to move projects from concept to commissioning with speed, precision and clarity.',
  'home.intro.linkProfile': 'Company Profile',
  'home.intro.linkLegacy': 'Our Legacy',
  'home.intro.imageAlt': 'Tenaro Global site team at an industrial plant',
  'home.intro.badgeTitle': 'A strategic extension of the Dehu Group',
  'home.intro.badgeText': 'Decades of engineering heritage',

  // ---- Home: key capabilities ----
  'home.caps.kicker': 'What we do',
  'home.caps.title': 'Key Capabilities',
  'home.caps.lead':
    'Five integrated capabilities under one roof, so every project moves from blueprint to handover with a single accountable partner.',
  'home.caps.epc.title': 'EPC Project Execution',
  'home.caps.epc.text':
    'End-to-end delivery from design to commissioning, ensuring cost control, schedule adherence and quality assurance.',
  'home.caps.engineering.title': 'Engineering Services',
  'home.caps.engineering.text':
    'Technical design optimization, system integration and project planning aligned to real-world execution challenges.',
  'home.caps.procurement.title': 'Procurement and Global Sourcing',
  'home.caps.procurement.text':
    'Strategic sourcing of equipment, materials and systems, leveraging global supplier networks and cost advantages.',
  'home.caps.construction.title': 'Construction and Site Execution',
  'home.caps.construction.text':
    'On-ground coordination, installation supervision and execution management across industrial projects.',
  'home.caps.trade.title': 'Trade and Commercial Solutions',
  'home.caps.trade.text':
    'Identification and execution of cross-border trade opportunities, creating value through price arbitrage and supply chain efficiency.',

  // ---- Home: global presence ----
  'home.presence.kicker': 'Global Presence',
  'home.presence.title': 'Connecting engineering capability with market opportunity.',
  'home.presence.note':
    'From our head office in <strong>Pune, India</strong>, we move industrial goods, materials and project expertise between India, the Middle East and Africa — supported by partners in Singapore and Australia.',

  // ---- Home: sectors ----
  'home.sectors.kicker': 'Sectors we serve',
  'home.sectors.title': 'Sector-focused solutions',
  'home.sectors.lead':
    'EPC contracting, procurement and global supply solutions across energy, oil and gas and process industries.',
  'home.sectors.viewSolutions': 'View solutions',
  'home.sectors.energy.title': 'Energy',
  'home.sectors.energy.text': 'Renewable and conventional — support for solar, wind and thermal power projects.',
  'home.sectors.energy.item1': 'Solar PV modules',
  'home.sectors.energy.item2': 'Wind auxiliary systems',
  'home.sectors.energy.item3': 'Thermal power',
  'home.sectors.energy.item4': 'Electrical infrastructure',
  'home.sectors.oilGas.title': 'Oil and Gas',
  'home.sectors.oilGas.text': 'Support for upstream, midstream and downstream facilities.',
  'home.sectors.oilGas.item1': 'Static equipment',
  'home.sectors.oilGas.item2': 'Piping systems',
  'home.sectors.oilGas.item3': 'Structural fabrication',
  'home.sectors.oilGas.item4': 'Procurement',
  'home.sectors.process.title': 'Process Industries',
  'home.sectors.process.text': 'Support for manufacturing, chemical and industrial production.',
  'home.sectors.process.item1': 'Industrial machinery',
  'home.sectors.process.item2': 'Fluid handling',
  'home.sectors.process.item3': 'Fabrication components',
  'home.sectors.process.item4': 'Project support',

  // ---- Home: why Tenaro ----
  'home.why.kicker': 'Why Tenaro',
  'home.why.title': 'Global Reach. Personalized Precision.',
  'home.why.lead': 'The stability of an established engineering group, the speed of a lean global team.',
  'home.why.imageAlt': 'Large industrial construction site with tower cranes',
  'home.why.agility.title': 'Engineered for Agility',
  'home.why.agility.text':
    'In a rapidly shifting global market, speed is a strategic asset. Unlike traditional bureaucratic giants, Tenaro operates with a lean decision-making structure. We respond to site challenges in real time, accelerating project timelines from concept to commissioning without compromising on complexity.',
  'home.why.legacy.title': 'Legacy of the Dehu Group',
  'home.why.legacy.text':
    'Tenaro Global is not a startup; it is an evolution. Backed by the decades-long technical heritage of Dehu Engineering, we bring a proven track record of industrial success to the global stage. Our clients benefit from the stability of an established firm paired with the innovative spirit of a global partner.',
  'home.why.precision.title': 'Uncompromising Precision',
  'home.why.precision.text':
    'Precision is our baseline, not our goal. We implement rigorous Quality Assurance (QA) and Quality Control (QC) protocols at every stage of the EPC lifecycle. By prioritizing strict schedule adherence and technical optimization, we ensure that every project meets the highest international safety and performance standards.',

  // ---- Home: credentials strip ----
  'home.creds.title': 'Our Industry Credentials',
  'home.creds.text': 'We adhere to the most stringent international standards for quality and safety.',
  'home.creds.link': 'View certificates',

  // ---- Global presence map ----
  'map.aria':
    "Map of Tenaro Global's presence: head office in Pune, India, with routes to {count} countries across the Middle East, Africa, the Americas and Asia-Pacific.",
  'map.hq.name': 'Pune, India',
  'map.hq.note': 'Head office',
  'map.filterGroup': 'Filter by region',
  'map.allRegions': 'All regions',
  'map.allLocations': 'All locations',
  'map.regionLocations': '{region} locations',
  'map.region.me': 'Middle East',
  'map.region.af': 'Africa',
  'map.region.am': 'Americas',
  'map.region.ap': 'Asia-Pacific',
  'map.country.SA': 'Saudi Arabia',
  'map.country.AE': 'United Arab Emirates',
  'map.country.OM': 'Oman',
  'map.country.YE': 'Yemen',
  'map.country.NG': 'Nigeria',
  'map.country.ET': 'Ethiopia',
  'map.country.KE': 'Kenya',
  'map.country.TZ': 'Tanzania',
  'map.country.MW': 'Malawi',
  'map.country.ZM': 'Zambia',
  'map.country.ZA': 'South Africa',
  'map.country.US': 'United States',
  'map.country.SG': 'Singapore',
  'map.country.AU': 'Australia',
  'map.country.IN': 'India',
  'map.viewGroup': 'Map view',
  'map.view.regional': 'India–Middle East–Africa',
  'map.view.world': 'World',
  'map.panel.hint': 'Select a region, a marker or a country to see details.',
  'map.panel.kicker': 'Region',
  'map.panel.close': 'Close region details',
  'map.panel.countries': 'Countries',
  'map.panel.partner': 'Partner: {name}',
  'map.panel.sectors': 'Sectors served',
  'map.panel.scope': 'Typical scope',
  'map.panel.cta': 'Talk to our team for this region',

  // ---- Typical scope labels (region panels) ----
  'scope.turnkey': 'Turnkey EPC',
  'scope.balance': 'Balance of Plant (BoP)',
  'scope.trading': 'Trading & Supply',

  // ---- Time-zone clocks ----
  'tz.title': 'We work across your time zone',
  'tz.lead': 'Local time now at our head office and in key markets.',
  'tz.headOffice': 'Head office',
  'tz.office.open': 'Office open',
  'tz.office.closed': 'Office closed',
  'tz.city.pune': 'Pune',
  'tz.city.dubai': 'Dubai',
  'tz.city.riyadh': 'Riyadh',
  'tz.city.lagos': 'Lagos',
  'tz.city.nairobi': 'Nairobi',
  'tz.city.johannesburg': 'Johannesburg',

  // ---- Export & logistics strip (items show only once confirmed in src/data/international.js) ----
  'export.title': 'Export and logistics support',
  'export.ports.title': 'Shipment from Indian ports',
  'export.ports.text': 'Consignments dispatched by sea from major Indian ports to your destination port.',
  'export.incoterms.title': 'Incoterms to suit your contract',
  'export.incoterms.text': 'Quotations on {incoterms} terms (Incoterms® 2020), agreed order by order.',
  'export.docs.title': 'Export documentation',
  'export.docs.text': 'Commercial invoice, packing list and certificate of origin prepared for customs clearance.',
  'export.fat.title': 'Pre-dispatch inspection & FAT',
  'export.fat.text': 'Inspection and factory acceptance testing before goods leave the works.',
  'export.tpi.title': 'Third-party inspection support',
  'export.tpi.text': 'Coordination with the inspection agency you nominate.',

  // ---- Contact form ----
  'contact.region.label': 'Project region',
  'contact.region.placeholder': 'Select a region',
  'contact.region.in': 'India',
  'contact.region.other': 'Other / not sure',
};

export default fr;
