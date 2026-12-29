// English source strings. Every key here must also exist in es, pt, it, zh and ar.js (npm run check:i18n).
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
  'nav.globalPresence': 'Global Presence',
  'nav.products': 'Products ＆ Solutions',
  'nav.services': 'Services',
  'nav.career': 'Career',
  'nav.contact': 'Contact Us',

  // ---- About Us sub-menu ----
  'about.companyProfile': 'Company Profile',
  'about.companyProfile.note': 'Who we are and what we do',
  'about.missionVision': 'Our Mission ＆ Vision',
  'about.missionVision.note': 'Where we are headed',
  'about.legacy': 'Our Legacy',
  'about.legacy.note': 'A strategic extension of the Dehu Group',
  'about.management': 'Management',
  'about.management.note': 'The people who lead Tenaro',
  'about.certifications': 'Certifications',
  'about.certifications.note': 'ISO 9001, 14001 and 45001',
  'about.partners': 'Our Partners',
  'about.partners.note': 'Our industrial ecosystem',
  'about.globalPresence': 'Our Global Presence',

  // ---- Our Global Presence page (copy from tenaroglobal.com/our-global-presence) ----
  'globalPresence.kicker': 'Our Global Presence',
  'globalPresence.title': 'A Truly <span>Global Engineering Network</span>',
  'globalPresence.lead':
    'A worldwide network delivering engineering excellence across key markets. Click any pin to see the companies in that location.',
  'globalPresence.pinLabel': '{location}: show companies',
  'globalPresence.close': 'Close',
  'meta.globalPresence.title': 'Our Global Presence',
  'meta.globalPresence.description': 'A worldwide network delivering engineering excellence across key markets.',
  'globalPresence.viewPage': 'View company page',
  'globalPresence.byRegion': 'Our companies by region',
  'globalPresence.region.americas': 'Americas',
  'globalPresence.region.europe': 'Europe',
  'globalPresence.region.mea': 'Middle East ＆ Africa',
  'globalPresence.region.apac': 'Asia-Pacific',
  'globalPresence.companies': '{count} companies',
  'globalPresence.opensWebsite': '(opens the company website in a new tab)',

  // ---- Company pages (/our-global-presence/<slug>); the company text itself is in src/i18n/pages ----
  'company.activities': 'Business Activities',
  'company.focus': 'Key Industry Focus',
  'company.info': 'Company Information',
  'company.address': 'Registered Address',
  'company.email': 'Email',
  'meta.companyUsa.title': 'Tenaro Global USA LLC',
  'meta.companyUsa.description': 'Tenaro Global USA LLC is a company established in Jacksonville, Florida, United States.',
  'meta.companyCanada.title': 'Tenaro Global Canada Inc',
  'meta.companyCanada.description': 'Tenaro Global Canada Inc is a company established in Brampton, Ontario, Canada.',
  'meta.companyGermany.title': 'Tenaro Global UG',
  'meta.companyGermany.description': 'Tenaro Global UG is a company established in Frankfurt, Germany.',
  'meta.companyUae.title': 'Tenaro Global UAE LLC',
  'meta.companyUae.description': 'Tenaro Global UAE LLC is a company established in the United Arab Emirates.',

  // ---- Certification names (codes stay untranslated) ----
  'cert.qms': 'Quality Management System',
  'cert.ems': 'Environmental Management System',
  'cert.ohs': 'Occupational Health ＆ Safety Management System',

  // ---- Office hours ----
  'hours.weekdays': 'Monday – Saturday: 9:00 AM – 6:00 PM',
  'hours.weekdaysShort': 'Mon – Sat: 9:00 AM – 6:00 PM',
  'hours.sunday': 'Sunday: Closed',
  'hours.timezone': 'Time Zone: IST (UTC+5:30)',

  // ---- Header ----
  'header.skipToContent': 'Skip to content',
  'header.homeLink': '{name} – Home',
  'header.primaryNav': 'Primary',
  'header.menu': 'Menu',
  'header.openMenu': 'Open menu',
  'header.closeMenu': 'Close menu',
  'header.enquireNow': 'Enquire Now',
  'header.language': 'Language',

  // ---- Footer ----
  'footer.linksTitle': 'Quick Links',
  'footer.aboutTitle': 'About Us',
  'footer.followTitle': 'Follow Us',
  'footer.contactTitle': 'Contact Us',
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
    'We are a multi-sector Engineering, Procurement and Construction company delivering efficient project execution and strategic trade solutions across global markets.',
  'home.hero.ctaCapabilities': 'Explore Our Capabilities',

  // ---- Home: key facts under the hero ----
  'home.facts.est.title': 'Est. 2026',
  'home.facts.est.text': 'Supported by the Dehu Group',
  'home.facts.reach.title': 'Presence across 11 global locations',

  // ---- Home: who we are ----
  'home.intro.title': 'We take projects from concept to commissioning.',
  'home.intro.statement':
    'Focused on delivering efficient project execution and strategic trade solutions across global markets.',
  'home.intro.linkProfile': 'Company Profile',
  'home.intro.linkLegacy': 'Our Legacy',
  'home.intro.imageAlt': 'Tenaro Global site team at an industrial plant',

  // ---- Home: key capabilities ----
  'home.caps.kicker': 'What we do',
  'home.caps.title': 'Key Capabilities',
  'home.caps.lead':
    'Nine integrated capabilities under one roof, so every project moves from blueprint to handover with a single accountable partner.',
  'home.caps.eng.title': 'Multidisciplinary Engineering, Simulation ＆ BIM',
  'home.caps.eng.text':
    'Multidisciplinary design, simulation and BIM modelling to plan projects before they reach site.',
  'home.caps.mfg.title': 'Heavy Manufacturing ＆ Certified Pressure Equipment and Vessels',
  'home.caps.mfg.text':
    'Heavy fabrication of certified pressure equipment and vessels for industrial clients.',
  'home.caps.epc.title': 'Turnkey EPC, Energy, Biofuels ＆ Waste-to-Energy',
  'home.caps.epc.text':
    'Turnkey EPC delivery across energy, biofuels and waste-to-energy projects, from design to commissioning.',
  'home.caps.civil.title': 'Civil ＆ Ground Engineering, Heavy Erection ＆ Rigging',
  'home.caps.civil.text':
    'Civil and ground works, heavy erection and rigging, carried out on site under one team.',
  'home.caps.revamp.title': 'Plant Revamping, Modernisation ＆ Emissions Retrofits',
  'home.caps.revamp.text':
    'Revamping and modernising existing plants, including emissions retrofits.',
  'home.caps.ops.title': 'Operations, Maintenance ＆ Plant Field Services',
  'home.caps.ops.text':
    'Operations, maintenance and field services that keep plants running after handover.',
  'home.caps.sourcing.title': 'Strategic Sourcing, Specialty Materials ＆ Project Logistics',
  'home.caps.sourcing.text':
    'Strategic sourcing of specialty materials, moved to site through managed project logistics.',
  'home.caps.qa.title': 'Quality Assurance, Third-Party Inspection ＆ NDT',
  'home.caps.qa.text':
    'Quality assurance, third-party inspection and non-destructive testing (NDT) at every stage.',
  'home.caps.staffing.title': 'Industrial Staffing, Technical Recruitment ＆ Global Deputation',
  'home.caps.staffing.text':
    'Industrial staffing, technical recruitment and global deputation of skilled people to project sites.',

  // ---- Home: global presence ----
  'home.presence.kicker': 'Global Presence',
  'home.presence.title': 'Connecting engineering capability with market opportunity.',
  'home.presence.note':
    'With offices and partner hubs spanning six continents, from North America and Europe to Oceania, Tenaro brings international engineering standards directly to the regions we serve. By uniting dedicated local expertise with a cohesive global network, we deliver reliable, grounded execution wherever our clients operate.',

  // ---- Home: sectors ----
  'home.sectors.kicker': 'Sectors we serve',
  'home.sectors.title': 'Industries ＆ Sectors served',
  'home.sectors.lead':
    'Our capabilities are most valuable where equipment performance, operational reliability and successful execution must work together.',
  'home.sectors.thermal.title': 'Thermal ＆ Captive Power Generation',
  'home.sectors.thermal.text':
    'Industrial boilers, captive power facilities, cogeneration packages, boiler pressure parts, turbine balance-of-plant systems and operational support for power and steam utilities.',
  'home.sectors.wte.title': 'Waste-to-Energy ＆ Biomass',
  'home.sectors.wte.text':
    'Municipal solid waste processing, RDF preparation and combustion, biomass- and agro-residue-fired energy systems and associated environmental controls.',
  'home.sectors.sugar.title': 'Sugar Mills ＆ Ethanol Distilleries',
  'home.sectors.sugar.text':
    'Sugarcane preparation and milling, juice evaporation and crystallisation, distillation utilities, ethanol infrastructure and integrated energy-efficiency improvements.',
  'home.sectors.chem.title': 'Chemicals ＆ Petrochemicals',
  'home.sectors.chem.text':
    'Engineered vessels, heat exchangers and tanks, process piping, instrumentation, utility networks and complete equipment integration.',
  'home.sectors.heavy.title': 'Heavy Engineering ＆ Metals',
  'home.sectors.heavy.text':
    'Structural fabrication, equipment erection, mechanical integration, steel-plant utilities and specialist industrial process equipment.',
  'home.sectors.apc.title': 'Environmental Air Pollution Control',
  'home.sectors.apc.text':
    'ESP systems, baghouses, flue-gas desulfurization, de-NOx technologies, emission-control retrofits and industrial exhaust management.',
  'home.sectors.water.title': 'Industrial Water ＆ Wastewater Infrastructure',
  'home.sectors.water.text':
    'Industrial water-handling, wastewater treatment infrastructure, ZLD integration, process utilities and connected piping systems.',
  'home.sectors.nuclear.title': 'Nuclear ＆ Defense Utilities',
  'home.sectors.nuclear.text':
    'Specialised engineering, precision manufacturing and industrial utility infrastructure, subject to applicable client qualifications, project approvals and statutory requirements.',
  // Earlier sector names, still used to label project case studies (CaseStudy.sector)
  'home.sectors.energy.title': 'Energy',
  'home.sectors.oilGas.title': 'Oil and Gas',
  'home.sectors.process.title': 'Process Industries',

  // ---- Home: why Tenaro ----
  'home.why.kicker': 'Why Tenaro',
  'home.why.title': 'Global Reach. Personalized Precision.',
  'home.why.lead': 'The stability of an established engineering group, the speed of a lean global team.',
  'home.why.imageAlt': 'Large industrial construction site with tower cranes',
  'home.why.agility.title': 'Quick to Respond',
  'home.why.agility.text':
    'Large contractors often need several layers of approval before anything changes on site. We keep our decision-making lean, so when a problem comes up, the people who can solve it are already involved. That keeps projects moving, even when the work is complex.',
  'home.why.legacy.title': 'Part of the Dehu Group',
  'home.why.legacy.text':
    'Tenaro Global may be a new name to some clients, but our technical background goes back decades through Dehu Engineering. You get the stability of an established firm and a team that is open to new ideas.',
  'home.why.precision.title': 'Careful at Every Stage',
  'home.why.precision.text':
    'We carry out QA and QC checks throughout the EPC lifecycle. We also watch the schedule closely and look for technical improvements as the work progresses, so that each project meets international safety and performance standards.',

  // ---- Home: why international clients choose Tenaro (wording taken from existing site copy) ----
  'home.intlWhy.kicker': 'For international clients',
  'home.intlWhy.title': 'Why International Clients choose Tenaro',
  'home.intlWhy.heritage.title': 'Legacy of the Dehu Group',
  'home.intlWhy.heritage.text':
    '19+ years of experience, backed by the technical heritage of Dehu Engineering and the stability of an established engineering group.',
  'home.intlWhy.compliance.title': 'Certified Compliance',
  'home.intlWhy.compliance.text':
    'Our quality, environmental and occupational health and safety management systems are certified to international standards.',

  // ---- About Us: leadership ----

  // ---- Services: standards & codes ----
  'standards.kicker': 'Quality',
  'standards.title': 'Standards ＆ codes we work to',
  'standards.lead': 'Engineering, product and industry standards applied in our projects.',
  'standards.certified': '(certified)',

  // ---- Home: credentials strip ----
  'home.creds.title': 'Our Industry Credentials',
  'home.creds.text': 'We adhere to the most stringent international standards for quality and safety.',
  'home.creds.link': 'View certificates',

  // ---- Global presence map ----
  'map.aria':
    'Map of the Tenaro Global network: head office in Pune, India, with routes to {count} offices and partner hubs across the Americas, Europe, the Middle East, Africa and Asia-Pacific.',
  'map.hq.name': 'Pune, India',
  'map.hq.note': 'Head office',
  'map.filterGroup': 'Filter by region',
  'map.allRegions': 'All regions',
  'map.allLocations': 'All locations',
  'map.region.eu': 'Europe',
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
  'map.view.regional': 'Europe, Africa ＆ India',
  'map.view.world': 'World',
  'map.panel.hint': 'Select a region, a marker or a country to see details.',
  'map.panel.kicker': 'Region',
  'map.panel.close': 'Close region details',
  'map.panel.countries': 'Countries',
  'map.panel.partner': 'Partner: {name}',
  'map.panel.office': 'Office: {name}',
  'map.legend.office': 'Tenaro office',
  'map.legend.partner': 'Partner hub',
  'map.panel.sectors': 'Sectors served',
  'map.panel.scope': 'Typical scope',
  'map.panel.cta': 'Talk to our team for this region',

  // ---- Typical scope labels (region panels) ----
  'scope.turnkey': 'Turnkey EPC',
  'scope.balance': 'Balance of Scope',
  'scope.trading': 'Trading ＆ Supply',

  // ---- Export & logistics strip (items show only once confirmed in src/data/international.js) ----
  'export.title': 'Export and logistics support',
  'export.ports.title': 'Shipment from Indian ports',
  'export.ports.text': 'Consignments dispatched by sea from major Indian ports to your destination port.',
  'export.incoterms.title': 'Incoterms to suit your contract',
  'export.incoterms.text': 'Quotations on {incoterms} terms (Incoterms® 2020), agreed order by order.',
  'export.docs.title': 'Export documentation',
  'export.docs.text': 'Commercial invoice, packing list and certificate of origin prepared for customs clearance.',
  'export.fat.title': 'Pre-dispatch inspection ＆ FAT',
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
  'common.comma': ', ', // between a city and its country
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
  'contact.form.sending': 'Sending…',
  'contact.form.sent': 'Thank you. We have received your enquiry and will get back to you.',
  'contact.form.error': 'Sorry, your message could not be sent. Please try again later or write to us at {email}.',
  'contact.topic.epc': 'EPC project enquiry',
  'contact.topic.procurement': 'Procurement ＆ sourcing',
  'contact.topic.trade': 'Trade ＆ supply',
  'contact.topic.partnership': 'Partnership',
  'contact.topic.careers': 'Careers',
  'contact.topic.other': 'Other',
  'contact.map.iframeTitle': '{name} on Google Maps',
  'contact.map.directions': 'Get directions',
  'contact.map.show': 'Show map',
  'contact.map.note': 'The map comes from Google. When you open it, Google receives your IP address and may set cookies.',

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
  'contact.req.sourcing': 'Sourcing ＆ trade',
  'contact.req.partnership': 'Partnership',
  'map.country.GH': 'Ghana',
  'map.country.CA': 'Canada',
  'map.country.BR': 'Brazil',
  'map.country.GT': 'Guatemala',
  'map.country.GB': 'United Kingdom',
  'map.country.DE': 'Germany',
  'map.country.MY': 'Malaysia',
  'map.country.TH': 'Thailand',
  'map.country.PH': 'Philippines',
  'map.country.LK': 'Sri Lanka',
  'map.country.ID': 'Indonesia',

  // ---- Page titles and meta descriptions (taken from each page's existing hero copy) ----
  'meta.titleTemplate': '{title} - Tenaro Global EPC Private Limited',
  'meta.home.title': 'Home',
  'meta.home.description':
    'Tenaro Global EPC Private Limited is a multi-sector Engineering, Procurement and Construction company delivering project execution and strategic trade solutions across India, the Middle East and Africa.',
  'meta.companyProfile.title': 'Company Profile',
  'meta.companyProfile.description':
    'A multi-sector EPC company with strong engineering and commercial expertise.',
  'meta.missionVision.title': 'Our Mission ＆ Vision',
  'meta.missionVision.description':
    'About Tenaro Global EPC Private Limited — what we are building, and how we intend to deliver it.',
  'meta.management.title': 'Management',
  'meta.management.description':
    'Meet the leadership of Tenaro Global EPC Private Limited: Kasiraj Ganapathy, Chairman, and Rishi Kasiraj, Managing Director.',
  'meta.legacy.title': 'Our Legacy',
  'meta.legacy.description': 'A strategic extension of the international ambitions of the Dehu Group of Companies.',
  'meta.certifications.title': 'Certifications',
  'meta.certifications.description':
    'Compliance ＆ Quality — we adhere to the most stringent international standards for quality and safety. ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018.',
  'meta.partners.title': 'Our Partners',
  'meta.partners.description':
    'A strong and reliable industrial ecosystem of manufacturing partners, engineering collaborators and supplier networks across India and international markets.',
  'meta.products.title': 'Products ＆ Solutions',
  'meta.products.description':
    'Sector-focused solutions across the energy, oil and gas, and process industries through a combination of EPC contracting, procurement and global supply solutions.',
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
  'book.yourTime': 'In your time zone ({tz}), that is',
  'book.sameZone': 'That matches your local time.',
  'book.prevDay': '(starting the previous day for you)',
  'book.nextDay': '(ending the next day for you)',
  'book.sundayClosed': 'Closed on Sundays (India time).',
  'book.requestCall': 'Request a call by email',
  'book.mailSubject': 'Call request from the website',
};

export default en;
