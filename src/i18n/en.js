// English source strings. Every key here must also exist in ar.js and fr.js.
// Keys are flat and grouped by area: common, nav, about, cert, hours, header, footer, cta, home, map.
// Strings may contain {placeholders} (filled by t(key, vars)) and simple <em>/<strong>/<span> tags
// (rendered only through <Rich k="..." />).

const en = {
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
  'about.globalPresence': 'Our Global Presence',
  'about.globalPresence.note': 'A truly global engineering network',

  // ---- Our Global Presence page (copy from tenaroglobal.com/our-global-presence) ----
  'globalPresence.kicker': 'Our Global Presence',
  'globalPresence.title': 'A Truly <span>Global Engineering Network</span>',
  'globalPresence.lead':
    'A worldwide network delivering engineering excellence across key markets. Click any pin to see the companies in that location.',
  'globalPresence.pinLabel': '{location} - show companies',
  'globalPresence.close': 'Close',
  'meta.globalPresence.title': 'Our Global Presence',
  'meta.globalPresence.description': 'A worldwide network delivering engineering excellence across key markets.',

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
  'header.language': 'Language',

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

  // ---- Home: why international clients choose Tenaro (wording taken from existing site copy) ----
  'home.intlWhy.kicker': 'For international clients',
  'home.intlWhy.title': 'Why international clients choose Tenaro',
  'home.intlWhy.heritage.title': 'Legacy of the Dehu Group',
  'home.intlWhy.heritage.text':
    'Backed by the decades-long technical heritage of Dehu Engineering: the stability of an established engineering group.',
  'home.intlWhy.iso.title': 'ISO 9001 · 14001 · 45001',
  'home.intlWhy.iso.text':
    'Certified Quality, Environmental and Occupational Health & Safety Management Systems.',
  'home.intlWhy.lean.title': 'Engineered for Agility',
  'home.intlWhy.lean.text':
    'A lean decision-making structure. We respond to site challenges in real time, from concept to commissioning.',
  'home.intlWhy.sourcing.title': 'Procurement and Global Sourcing',
  'home.intlWhy.sourcing.text':
    'Strategic sourcing of equipment, materials and systems, leveraging global supplier networks and cost advantages.',

  // ---- About Us: leadership ----
  'leaders.kicker': 'Leadership',
  'leaders.title': 'Our leadership team',
  'leaders.linkedin': '{name} on LinkedIn',

  // ---- Services: standards & codes ----
  'standards.kicker': 'Quality',
  'standards.title': 'Standards & codes we work to',
  'standards.lead': 'Engineering, product and industry standards applied in our projects.',
  'standards.certified': '(certified)',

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
  'scope.balance': 'Balance of Scope',
  'scope.trading': 'Trading & Supply',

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

  // ---- Case studies (Home) ----
  'cases.kicker': 'Project references',
  'cases.title': 'Selected projects',
  'cases.lead': 'A sample of work delivered for clients in our markets.',
  'cases.scope': 'Scope',
  'cases.outcome': 'Outcome',
  'cases.viewAll': 'View all projects',

  // ---- Projects page ----
  'nav.projects': 'Projects',
  'projects.title': 'Projects',
  'projects.lead': 'Project references from our markets across India, the Middle East, Africa and beyond.',
  'projects.filterLabel': 'Filter projects by region',
  'projects.otherRegions': 'Other regions',
  'projects.count': '{count} projects shown',

  // ---- Client logo strip (Home) ----
  'logos.label': 'Client logos',
  'logos.title': 'Clients we have worked with',
  'logos.pauseHint': 'Client logos, scrolling. Hover or focus to pause.',

  // ---- Quick-contact panel ----
  'chat.whatsapp': 'WhatsApp',
  'chat.whatsappMessage': "Hello Tenaro, I'd like to discuss a project.",
  'common.newTab': '(opens in a new tab)',
  'common.breadcrumb': 'Breadcrumb',
  'chat.toTop': 'Scroll to top',
  'chat.dialog': 'Contact Tenaro Global',
  'chat.title': 'Hi there! How can we help?',
  'chat.hours': 'Monday – Saturday, 9:00 AM – 6:00 PM IST',
  'chat.call': 'Call us',
  'chat.email': 'Email',
  'chat.open': 'Open quick contact',
  'chat.close': 'Close quick contact',

  // ---- 404 page ----
  'notFound.code': 'Error 404',
  'notFound.title': "This page doesn't seem to exist.",
  'notFound.text': 'It looks like the link pointing here was faulty.',
  'notFound.back': 'Back to Home',

  // ---- Contact page ----
  'contact.hero.title': 'Contact us',
  'contact.hero.lead':
    'Tell us about your project, sourcing requirement or partnership idea. We’ll connect you with the right team.',
  'contact.cards.title': 'Get in Touch',
  'contact.cards.phone': 'Contact Numbers',
  'contact.cards.email': 'Email',
  'contact.cards.international': 'International Business',
  'contact.cards.hours': 'Business Hours',
  'contact.cards.office': 'Head Office',
  'contact.cards.address': '{address}, India.',
  'contact.form.title': 'Send Us a Message',
  'contact.form.required': 'Fields marked * are required.',
  'contact.form.first': 'First name',
  'contact.form.last': 'Last name',
  'contact.form.phone': 'Phone number',
  'contact.form.email': 'Email',
  'contact.form.company': 'Company',
  'contact.form.topic': 'Enquiry type',
  'contact.form.message': 'Message',
  'contact.form.messagePlaceholder': 'Briefly describe your scope, location and timeline',
  'contact.form.submit': 'Submit',
  'contact.form.sent': "Your email app should open with the message ready to send. If it doesn't, write to us at {email}.",
  'contact.topic.epc': 'EPC project enquiry',
  'contact.topic.procurement': 'Procurement & sourcing',
  'contact.topic.trade': 'Trade & supply',
  'contact.topic.partnership': 'Partnership',
  'contact.topic.careers': 'Careers',
  'contact.topic.other': 'Other',
  'contact.map.iframeTitle': '{name} on Google Maps',
  'contact.map.directions': 'Get directions',

  // ---- Contact form ----
  'contact.region.label': 'Project region',
  'contact.region.placeholder': 'Select a region',
  'contact.region.in': 'India',
  'contact.region.other': 'Other / not sure',
  'contact.country.label': 'Country',
  'contact.country.placeholder': 'Select your country',
  'contact.country.other': 'Other',
  'contact.req.label': 'Requirement',
  'contact.req.placeholder': 'Select a requirement',
  'contact.req.turnkey': 'Turnkey EPC',
  'contact.req.balance': 'Balance of Scope',
  'contact.req.equipment': 'Equipment supply',
  'contact.req.sourcing': 'Sourcing & trade',
  'contact.req.partnership': 'Partnership',
  'map.country.GH': 'Ghana',
  'map.country.CA': 'Canada',
  'map.country.BR': 'Brazil',
  'map.country.GT': 'Guatemala',
  'map.country.GB': 'United Kingdom',
  'map.country.DE': 'Germany',

  // ---- Page titles and meta descriptions (taken from each page's existing hero copy) ----
  'meta.titleTemplate': '{title} - Tenaro Global EPC Private Limited',
  'meta.home.title': 'Home',
  'meta.home.description':
    'Tenaro Global EPC Private Limited is a multi-sector Engineering, Procurement and Construction company delivering project execution and strategic trade solutions across India, the Middle East and Africa.',
  'meta.about.title': 'About Us',
  'meta.about.description':
    'Tenaro Global EPC Private Limited represents the strategic evolution of the Dehu Engineering Group.',
  'meta.companyProfile.title': 'Company Profile',
  'meta.companyProfile.description':
    'A structured, execution-focused EPC platform that combines engineering understanding with commercial awareness.',
  'meta.missionVision.title': 'Our Mission & Vision',
  'meta.missionVision.description':
    'About Tenaro Global EPC Private Limited — what we are building, and how we intend to deliver it.',
  'meta.legacy.title': 'Our Legacy',
  'meta.legacy.description': 'A strategic extension of the international ambitions of the Dehu Group of Companies.',
  'meta.certifications.title': 'Certifications',
  'meta.certifications.description':
    'Compliance & Quality — we adhere to the most stringent international standards for quality and safety. ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018.',
  'meta.partners.title': 'Our Partners',
  'meta.partners.description':
    'A strong and reliable industrial ecosystem of manufacturing partners, engineering collaborators and supplier networks across India and international markets.',
  'meta.products.title': 'Products & Solutions',
  'meta.products.description':
    'Sector-focused solutions across energy, oil and gas and process industries through a combination of EPC contracting, procurement and global supply solutions.',
  'meta.services.title': 'Services',
  'meta.services.description':
    'A comprehensive suite of engineering and commercial services designed to navigate the complexities of modern industrial projects.',
  'meta.projects.title': 'Projects',
  'meta.projects.description': 'Project references from our markets across India, the Middle East, Africa and beyond.',
  'meta.career.title': 'Career',
  'meta.career.description':
    'Join a legacy of engineering excellence. At Tenaro Global, we don’t just offer jobs; we offer the platform to engineer global change.',
  'meta.contact.title': 'Contact us',
  'meta.contact.description':
    'Tell us about your project, sourcing requirement or partnership idea. We’ll connect you with the right team.',
  'meta.disclaimer.title': 'Disclaimer',
  'meta.disclaimer.description': 'Disclaimer for the Tenaro Global EPC Private Limited website.',
  'meta.privacy.title': 'Privacy Policy',
  'meta.privacy.description': 'Privacy Policy of Tenaro Global EPC Private Limited.',
  'meta.notFound.title': 'Page not found',
  'meta.notFound.description': 'The page you are looking for could not be found.',

  // ---- Contact: book a call ----
  'book.title': 'Book a call',
  'book.officeHours': 'Our office hours are Monday to Saturday, 09:00–18:00 India time (IST).',
  'book.yourTime': 'In your time zone ({tz}) that is',
  'book.sameZone': 'That matches your local time.',
  'book.prevDay': '(starting the previous day for you)',
  'book.nextDay': '(ending the next day for you)',
  'book.sundayClosed': 'Closed on Sundays (India time).',
  'book.requestCall': 'Request a call by email',
  'book.mailSubject': 'Call request from the website',
};

export default en;
