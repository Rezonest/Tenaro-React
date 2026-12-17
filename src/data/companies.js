// Pages for the Tenaro companies abroad, one per entry, at /our-global-presence/<slug>.
// Each page: a photo of the country's industry, the establishment and purpose text (no heading),
// Business Activities, Key Industry Focus and Company Information.
// To add a country, add an entry here, its two photos in public/images/companies/,
// `meta.<metaId>.title` / `.description` in src/i18n/en.js and es.js,
// `page: '<slug>'` on its entry in globalPresence.js, and the photo credits in photoCredits.js.
// The company text is in English only; headings and labels are translated through src/i18n.
import { publicUrl } from './site';

/**
 * @typedef {'oem' | 'heavy' | 'power' | 'oilGas' | 'chemicals' | 'wasteEnergy' | 'machinery'
 *   | 'civil' | 'construction' | 'renewable' | 'water' | 'process' | 'environment' | 'automation' | 'maintenance'} SectorIcon
 * @typedef {Object} CompanyPage
 * @property {string} name
 * @property {string} metaId        Key under meta.* in src/i18n for the browser title and description.
 * @property {string} country       Shown above the title.
 * @property {string} city          Shown in the page banner.
 * @property {string} hero          Banner photo: the country's industry.
 * @property {string} [heroPosition] Part of the banner photo to keep in view (CSS background-position).
 * @property {{ src: string, alt: string }} photo  Photo beside the text.
 * @property {string[]} intro       Establishment and purpose, one string per paragraph.
 * @property {{ title: string, text: string }[]} activities
 * @property {{ name: string, icon: SectorIcon }[]} sectors
 * @property {{ address: string[], email: string }} contact  address: one string per line; empty hides the address.
 */

/** @type {Record<string, CompanyPage>} */
export const COMPANY_PAGES = {
  usa: {
    name: 'Tenaro Global USA LLC',
    metaId: 'companyUsa',
    country: 'United States of America',
    city: 'Jacksonville, Florida',
    hero: publicUrl('/images/companies/usa-jacksonville-skyline.jpg'),
    photo: {
      src: publicUrl('/images/companies/usa-jea-northside.jpg'),
      alt: 'JEA Northside Generating Station, Jacksonville, Florida',
    },
    intro: [
      'Tenaro Global USA LLC was established in Jacksonville, Florida, to develop commercial and technical relationships with American equipment manufacturers, engineering companies and industrial contractors.',
      'The company focuses on helping clients extend their engineering and manufacturing capacity through specialised outsourcing, contract manufacturing and international procurement arrangements.',
      'By working with the wider Tenaro network, American businesses can access additional technical resources and manufacturing capabilities without necessarily expanding their own production infrastructure. Engagements can range from individual engineered components to recurring manufacturing requirements and defined project packages.',
    ],
    activities: [
      {
        title: 'Engineering Outsourcing',
        text: 'Project-based engineering support covering mechanical and thermal design, structural detailing, piping engineering, plant modelling, electrical and instrumentation engineering, and advanced simulation.',
      },
      {
        title: 'OEM ＆ Contract Manufacturing Partnerships',
        text: 'Manufacturing of engineered components, pressure equipment, boiler assemblies, industrial fans, modular process skids, fabricated structures and precision-machined components through qualified manufacturing partners overseas.',
      },
      {
        title: 'Industrial Equipment ＆ Replacement Components',
        text: 'Supply of steam drums, headers, superheaters, economisers, membrane waterwall panels, industrial auxiliaries and replacement equipment for operating facilities.',
      },
      {
        title: 'Supply Chain Development',
        text: 'International vendor development, technical sourcing, procurement coordination, manufacturing expediting and project logistics.',
      },
      {
        title: 'Manufacturing Quality ＆ Compliance',
        text: 'Project-specific quality assurance plans, inspection and test plan coordination, material traceability, non-destructive testing and third-party inspection against applicable client specifications.',
      },
    ],
    sectors: [
      { name: 'Original Equipment Manufacturers (OEMs)', icon: 'oem' },
      { name: 'Heavy Engineering ＆ Industrial Manufacturing', icon: 'heavy' },
      { name: 'Thermal ＆ Captive Power Generation', icon: 'power' },
      { name: 'Oil ＆ Gas', icon: 'oilGas' },
      { name: 'Chemicals ＆ Petrochemicals', icon: 'chemicals' },
      { name: 'Waste-to-Energy ＆ Biomass', icon: 'wasteEnergy' },
      { name: 'Industrial Machinery ＆ Equipment', icon: 'machinery' },
    ],
    contact: {
      address: ['12469 Shady Bridge Trail', 'Jacksonville, FL 32258, United States'],
      email: 'info.usa@tenaroglobal.com',
    },
  },
  canada: {
    name: 'Tenaro Global Canada Inc',
    metaId: 'companyCanada',
    country: 'Canada',
    city: 'Brampton, Ontario',
    hero: publicUrl('/images/companies/canada-toronto.jpg'),
    photo: {
      src: publicUrl('/images/companies/canada-hamilton-steel.jpg'),
      alt: 'Steel mill in Hamilton, Ontario',
    },
    intro: [
      "Tenaro Global Canada Inc was established in Ontario to develop Tenaro's engineering and industrial business presence in Canada.",
      'The company focuses on supporting engineering consultancies, construction contractors, industrial plant owners and equipment manufacturers with specialised engineering resources, contract manufacturing and technical project support.',
      'Its purpose is to provide Canadian businesses with access to complementary technical and manufacturing capabilities, whether for new infrastructure development, industrial expansion or the modernisation of existing assets.',
    ],
    activities: [
      {
        title: 'Multidisciplinary Engineering ＆ BIM',
        text: 'Civil and structural engineering, reinforcement detailing, mechanical and piping engineering, 3D modelling, Building Information Modelling (BIM), and advanced engineering analysis using FEA and CFD.',
      },
      {
        title: 'Infrastructure Engineering',
        text: 'Engineering and detailing for bridges, industrial buildings, marine structures, telecommunications towers, transmission infrastructure and renewable energy installations.',
      },
      {
        title: 'Industrial Equipment ＆ Contract Manufacturing',
        text: 'Sourcing and supply of pressure vessels, heat exchangers, boiler components, structural steel assemblies and custom-engineered industrial equipment.',
      },
      {
        title: 'Asset Reliability ＆ Plant Modernisation',
        text: 'Technical audits, residual life assessments, equipment performance evaluation, maintenance optimisation and engineering solutions for ageing industrial assets.',
      },
      {
        title: 'Specialised Procurement ＆ Quality Assurance',
        text: 'Technical procurement, supplier qualification, manufacturing inspections, material traceability and third-party inspection coordination.',
      },
    ],
    sectors: [
      { name: 'Civil Engineering ＆ Infrastructure', icon: 'civil' },
      { name: 'Industrial Construction', icon: 'construction' },
      { name: 'Power Generation ＆ Industrial Utilities', icon: 'power' },
      { name: 'Heavy Engineering ＆ Metals', icon: 'heavy' },
      { name: 'Renewable Energy Infrastructure', icon: 'renewable' },
      { name: 'Industrial Water ＆ Wastewater Management', icon: 'water' },
      { name: 'Process Industries', icon: 'process' },
    ],
    contact: {
      address: ['30 Olde Town Rd', 'Brampton, ON L6X 4T9, Canada'],
      email: 'info.canada@tenaroglobal.com',
    },
  },
  germany: {
    name: 'Tenaro Global UG',
    metaId: 'companyGermany',
    country: 'Germany',
    city: 'Frankfurt',
    hero: publicUrl('/images/companies/germany-frankfurt.jpg'),
    heroPosition: 'center 25%',
    photo: {
      src: publicUrl('/images/companies/germany-basf-ludwigshafen.jpg'),
      alt: 'BASF chemical site, Ludwigshafen, Germany',
    },
    intro: [
      'Tenaro Global UG was established in Frankfurt to develop industrial and technological partnerships between European businesses and Tenaro\'s international network.',
      'The company\'s purpose is twofold: to introduce Tenaro\'s engineering and manufacturing capabilities to European businesses, and to develop relationships with European technology providers and equipment manufacturers seeking opportunities in international industrial markets.',
      'Through technical collaboration, complementary manufacturing arrangements and joint project development, Tenaro Global UG seeks to build long-term commercial relationships that create value for both European and international partners.',
    ],
    activities: [
      {
        title: 'Technology ＆ Industrial Partnerships',
        text: 'Development of collaborative arrangements with technology developers, specialised equipment manufacturers and engineering companies for international industrial projects.',
      },
      {
        title: 'International Market Development',
        text: 'Supporting European industrial businesses in identifying project opportunities, developing commercial relationships and accessing complementary execution resources across Tenaro\'s international network.',
      },
      {
        title: 'Engineering ＆ Contract Manufacturing Collaboration',
        text: 'Multidisciplinary engineering, design optimisation, precision manufacturing, pressure equipment fabrication and industrial component development through project-specific partnerships.',
      },
      {
        title: 'Environmental ＆ Energy Technologies',
        text: 'Technical collaboration involving industrial energy efficiency, alternative fuel conversion, waste-to-energy systems, combustion technologies and air pollution control solutions.',
      },
      {
        title: 'European Strategic Sourcing',
        text: 'Identification and procurement of specialised industrial equipment, instrumentation, automation systems, engineered components and technologies for international projects.',
      },
    ],
    sectors: [
      { name: 'Industrial Technology ＆ Machinery', icon: 'machinery' },
      { name: 'Heavy Engineering ＆ Precision Manufacturing', icon: 'heavy' },
      { name: 'Environmental ＆ Emission Control Technologies', icon: 'environment' },
      { name: 'Waste-to-Energy ＆ Biomass', icon: 'wasteEnergy' },
      { name: 'Power Generation ＆ Energy Efficiency', icon: 'power' },
      { name: 'Industrial Automation ＆ Control Systems', icon: 'automation' },
      { name: 'Chemical ＆ Process Engineering', icon: 'chemicals' },
    ],
    contact: {
      address: ['Berlinerstr. 300b (c/o REGUS)', '63065 Offenbach, Germany'],
      email: 'info.germany@tenaroglobal.com',
    },
  },
  uae: {
    name: 'Tenaro Global UAE LLC',
    metaId: 'companyUae',
    country: 'United Arab Emirates',
    city: 'Dubai',
    hero: publicUrl('/images/companies/uae-dubai.jpg'),
    photo: {
      src: publicUrl('/images/companies/uae-ruwais-refinery.jpg'),
      alt: 'Refinery at Ruwais, United Arab Emirates',
    },
    intro: [
      'Tenaro Global LLC was established in the United Arab Emirates to develop a regional commercial platform for industrial procurement, international trade and project-related services across the Middle East.',
      'The company focuses on connecting EPC contractors, industrial operators and procurement organisations with international manufacturers, specialist suppliers and technical service providers.',
      'Its purpose extends beyond conventional industrial trading. Tenaro Global LLC seeks to coordinate the sourcing, inspection, transportation and delivery of engineered products, while facilitating access to specialist engineering resources and technical personnel for regional industrial projects.',
    ],
    activities: [
      {
        title: 'Industrial Trading ＆ Project Procurement',
        text: 'Sourcing and supply of seamless tubes, pressure piping materials, valves, pumps, electric motors, instrumentation, industrial equipment and Maintenance, Repair and Operations (MRO) supplies.',
      },
      {
        title: 'Specialty Materials ＆ Consumables',
        text: 'Procurement and distribution of duplex stainless steel and nickel-alloy welding consumables, flux-cored welding wires, specialised industrial lubricants and other project-specific materials.',
      },
      {
        title: 'Engineered Equipment Supply',
        text: 'Supply of pressure vessels, heat exchangers, storage tanks, modular process skids, boiler pressure parts, industrial fans and fabricated equipment assemblies.',
      },
      {
        title: 'International Freight ＆ Project Logistics',
        text: 'Coordination of breakbulk shipments, over-dimensional and out-of-gauge cargo, heavy equipment transportation, port handling, customs clearance and international freight.',
      },
      {
        title: 'EPC ＆ Industrial Construction Support',
        text: 'Engineering and procurement packages, heavy equipment erection, structural steel installation, high-pressure process piping and technical site-execution support.',
      },
      {
        title: 'Industrial Staffing ＆ Global Deputation',
        text: 'Project-specific recruitment and mobilisation of engineers, qualified welders, pipe fitters, riggers, instrumentation technicians, commissioning specialists and industrial maintenance personnel.',
      },
      {
        title: 'Inspection ＆ Quality Assurance',
        text: 'Supplier evaluation, manufacturing inspections, non-destructive testing coordination, material certification verification and pre-dispatch quality documentation.',
      },
    ],
    sectors: [
      { name: 'Oil ＆ Gas', icon: 'oilGas' },
      { name: 'Chemicals ＆ Petrochemicals', icon: 'chemicals' },
      { name: 'Power Generation ＆ Industrial Utilities', icon: 'power' },
      { name: 'EPC ＆ Industrial Construction', icon: 'construction' },
      { name: 'Heavy Engineering ＆ Metals', icon: 'heavy' },
      { name: 'Industrial Water ＆ Wastewater Infrastructure', icon: 'water' },
      { name: 'Industrial Maintenance ＆ Plant Turnarounds', icon: 'maintenance' },
    ],
    contact: {
      address: [],
      email: 'info.uae@tenaroglobal.com',
    },
  },
};

export const companyPath = (slug) => `/our-global-presence/${slug}`;
