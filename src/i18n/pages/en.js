// English text of the inner pages, grouped by page. Read with page('<group>') from useT().
// es.js, pt.js, it.js, zh.js and ar.js in this folder must have exactly the same shape:
// same keys, same number of items in every list, same {placeholders} and <strong>/<span> tags.
// Company names, standards codes and addresses are never translated.

const en = {
  // ---- Place names (pins and company cards on Our Global Presence; city names on the Home map) ----
  places: {
    jax: 'Jacksonville, United States',
    tor: 'Brampton, Canada',
    gua: 'Guatemala City, Guatemala',
    sao: 'Brazil',
    lon: 'London, United Kingdom',
    fra: 'Frankfurt, Germany',
    acc: 'Accra, Ghana',
    dxb: 'Dubai, UAE',
    nbo: 'Nairobi, Kenya',
    sin: 'Singapore',
    per: 'Perth, Australia',
  },
  cities: {
    'Guatemala City': 'Guatemala City',
    Jacksonville: 'Jacksonville',
    Toronto: 'Toronto',
    Brasília: 'Brasília',
    London: 'London',
    Frankfurt: 'Frankfurt',
    Dubai: 'Dubai',
    Accra: 'Accra',
    Nairobi: 'Nairobi',
    Perth: 'Perth',
  },

  // ---- Company Profile ----
  profile: {
    lead: 'A multi-sector EPC company with strong engineering and commercial expertise.',
    overview: 'Overview',
    p1: 'Tenaro Global EPC Private Limited is a multi-sector Engineering, Procurement and Construction company focused on project execution, global procurement and trade-driven solutions across international markets.',
    p2: 'The company was established with a clear intent to build a structured and execution-focused EPC platform that combines engineering understanding with commercial awareness.',
    scopeKicker: 'What we cover',
    scopeTitle: 'Scope of Operations',
    scope: [
      { title: 'EPC Contracting', text: 'Complete engineering, procurement and construction solutions.' },
      { title: 'Procurement ＆ Sourcing', text: 'A strategic global network for critical materials and equipment.' },
      { title: 'Project Execution Support', text: 'Ensuring on-time, within-budget project delivery.' },
      { title: 'Cross-Border Trade', text: 'Investigating international markets and logistics.' },
    ],
    strengthsKicker: 'Our strengths',
    strengthsTitle: 'What we bring to the table',
    strengths: [
      'Exposure to industrial manufacturing environments',
      'Access to a robust network of suppliers and execution partners',
      'Flexibility in approach and scalability in delivery',
    ],
    statement: 'Tenaro is designed to be <span>lean, responsive and globally oriented</span>.',
    imageAlt: 'Industrial boiler plant structure',
    aheadKicker: 'Looking ahead',
    aheadTitle: 'Priority for the future',
    aheadText:
      'As we move forward, our priority is to build a credible track record through disciplined execution and long-term client relationships.',
    aheadChips: ['Disciplined execution', 'Long-term relationships'],
  },

  // ---- Our Mission & Vision ----
  mission: {
    lead: 'About Tenaro Global EPC Private Limited — what we are building, and how we intend to deliver it.',
    vision: 'Vision',
    visionText:
      'To build a globally integrated EPC and trade platform that connects engineering capability with market opportunity across regions. We aim to establish Tenaro as a reliable execution partner known for disciplined delivery, commercial clarity and a strong presence across international markets.',
    kicker: 'Mission',
    title: 'Four commitments that guide every project',
    items: [
      { title: 'Execution and Discipline', text: 'To deliver projects with a strong focus on execution, cost efficiency and timeline discipline.' },
      { title: 'Partnerships', text: 'To build long-term partnerships based on trust, transparency and consistent performance.' },
      { title: 'Global Sourcing', text: 'To leverage global sourcing and supply chain networks for optimized project outcomes.' },
      { title: 'Continuous Learning', text: 'To continuously learn, adapt and strengthen our execution capabilities.' },
    ],
  },

  // ---- Management (names and photos: src/pages/Management.jsx, same order as leaders) ----
  management: {
    lead: 'Experience Meets Enterprise',
    p1: 'Tenaro Global EPC Private Limited is led by two generations of entrepreneurial leadership, bringing together decades of industrial experience, contemporary business perspectives and a shared vision for global growth.',
    p2: 'Our management combines established engineering expertise with international business development, strategic thinking and an evolving understanding of technology and global industrial markets.',
    leaders: [
      {
        role: 'Chairman',
        text: [
          'A Mechanical Engineer with three decades of industrial experience, Kasiraj Ganapathy began his professional journey in the boiler industry before embarking on his entrepreneurial journey with the establishment of Dehu Engineering (India) Private Limited, where he serves as Founder and Managing Director.',
          'His extensive experience in engineering, manufacturing and industrial business development forms a strong foundation for Tenaro. As Chairman, he brings strategic direction, industrial knowledge and an entrepreneurial perspective to the company\'s long-term development.',
        ],
        vision: '',
      },
      {
        role: 'Managing Director',
        text: [
          'Rishi Kasiraj holds an MSc in Management with a focus on Finance from University College London (UCL). His academic background in business management and finance, complemented by his involvement in establishing international representative offices, has shaped his approach to global business development.',
          'As Managing Director of Tenaro, he brings a contemporary perspective to strategic growth, international expansion, business development and emerging technological opportunities.',
        ],
        vision: 'His long-term vision is to build an India-origin enterprise capable of delivering a wide spectrum of industrial and engineering solutions to the world.',
      },
    ],
    valuesTitle: 'Our Leadership Philosophy',
    valuesText: 'We believe that experience and innovation are most powerful when they complement each other. Our leadership brings together the wisdom gained through decades of industrial entrepreneurship and the ambitions of a new generation, creating a balance between proven practices and forward-looking ideas.',
    valuesIntro: 'Our decisions and relationships are guided by three fundamental values.',
    values: [
      { title: 'Integrity', text: 'Conducting business with honesty, transparency and ethical conviction.' },
      { title: 'Responsibility', text: 'Taking ownership of our commitments and recognising our obligations towards clients, partners, employees and stakeholders.' },
      { title: 'Sustainability', text: 'Pursuing responsible industrial development and long-term value creation.' },
    ],
    statement: 'Together, our leadership is committed to building an organisation that is <span>globally connected, technically competent and grounded in its Indian roots</span>.',
  },

  // ---- Our Legacy ----
  legacy: {
    title: 'Tenaro is a strategic extension of the Dehu Group of Companies',
    lead: 'Building the Future with Combined Expertise.',
    mergeLabel: 'Dehu Group and Tenaro Global',
    evoKicker: 'The Evolution of Tenaro Global EPC Private Limited',
    evoTitle: 'A Strategic Extension of International Ambitions',
    evo1: 'Tenaro Global EPC Private Limited was established as a definitive, strategic extension of the international business development activities originally engineered within Dehu Engineering (India) Private Limited. Driven by next-generation family leadership, the transition marks an evolution from localized industrial execution to global scale.',
    evo2: 'As cross-border industrial opportunities expanded, a dedicated enterprise was structured to focus exclusively on global market penetration, international joint ventures, high-spec exports and utility-scale EPC project execution. This blueprint led to the formal incorporation of Tenaro Global EPC, deploying an agile, specialized international team while remaining fundamentally anchored to the multi-decadal manufacturing foundation of the Dehu Group.',
    ecoKicker: 'The Dehu Group Ecosystem',
    ecoTitle: 'Leveraging a Diversified B2B Industrial Ecosystem',
    ecoText:
      'Through this foundational synergy, Tenaro seamlessly inherits the operational background of the Dehu Group of Companies. Dehu stands as a heavily diversified industrial ecosystem possessing deep capabilities across:',
    eco: [
      'Heavy Equipment Manufacturing ＆ Precision Engineering',
      'Turnkey EPC Infrastructure ＆ On-Site Project Management',
      'Plant Operations, Preventive Maintenance (O＆M) ＆ Technical Consultancy',
      'Industrial Trading, International Logistics ＆ Supply Chain Coordination',
    ],
    sectorsIntro: 'Collectively, this collaborative ecosystem serves mission-critical global sectors including:',
    sectors: [
      'Utility Power Generation',
      'Sugar ＆ Distillery',
      'Industrial Water Management',
      'Oil ＆ Gas Infrastructure',
      'Heavy Process Industries',
      'Waste-to-Energy ＆ Biomass',
      'Chemicals ＆ Petrochemicals',
      'Heavy Engineering ＆ Metals',
      'Environmental Air Pollution Control',
      'Nuclear ＆ Defense Utilities',
    ],
    capsKicker: 'Our Global Growth Platform',
    capsTitle: 'End-to-End Capabilities',
    caps: [
      {
        title: 'Inherited Engineering Expertise',
        text: 'Rooted in the rich engineering heritage of Dehu Engineering India, our core competency is backed by a multigenerational lineage of technical proficiency, strict quality compliance and reliable asset delivery.',
      },
      {
        title: 'Strategic Global Partnerships',
        text: 'Operating as the international gateway for the group, we establish cross-border collaborations, connect supply chains and build long-term partnerships across key markets in India, the Middle East and Africa.',
      },
      {
        title: 'Scalable Industrial Infrastructure',
        text: 'Supported by substantial heavy engineering manufacturing footprints, our operations scale smoothly from initial custom components to complete, large-scale industrial assembly.',
      },
      {
        title: 'Next-Gen Innovation ＆ O＆M',
        text: 'We pair field-tested Operations and Maintenance (O＆M) methodologies with modern, digital engineering tools to guarantee optimal plant availability, thermal efficiency and lifecycle reliability.',
      },
      {
        title: 'Sustainable Engineering Solutions',
        text: 'Our forward-thinking project frameworks prioritize environmental compliance, lower carbon footprints, waste reduction and energy-efficient water and process loop systems.',
      },
    ],
  },

  // ---- Certifications ----
  certs: {
    title: 'Our Industry Credentials',
    lead: 'Compliance ＆ Quality — we adhere to the most stringent international standards for quality and safety.',
    kicker: 'Certified management systems',
    heading: 'Quality, environment, health and safety',
    hint: 'Click a certificate to view it full size.',
    view: 'View {code} certificate full size',
    alt: '{code} certificate – Tenaro Global EPC Private Limited',
    dialog: '{code} certificate',
    ctaTitle: 'Looking for Custom Solutions?',
    ctaText: 'Share your requirements and our team will get back to you with technical specifications.',
    ctaButton: 'Request Technical Specs',
  },

  // ---- Our Partners ----
  partners: {
    cities: {
      Pune: 'Pune',
      Chennai: 'Chennai',
      Tiruchirappalli: 'Tiruchirappalli',
      'New Delhi': 'New Delhi',
      Bangalore: 'Bangalore',
      Hyderabad: 'Hyderabad',
      Ahmedabad: 'Ahmedabad',
      Mysore: 'Mysore',
      Mumbai: 'Mumbai',
    },
    lead: 'A strong and reliable industrial ecosystem of manufacturing partners, engineering collaborators and supplier networks across India and international markets.',
    kicker: 'Our ecosystem',
    title: 'Backed by established industry environments',
    p1: 'Tenaro Global EPC operates with access to a strong and reliable industrial ecosystem, supported by experienced manufacturing partners, engineering collaborators and supplier networks across India and international markets.',
    p2: 'The company benefits from its association with established industry environments, including exposure to organizations such as Dehu Engineering (India) Private Limited, which brings extensive experience in industrial manufacturing and engineering systems.',
    groupTitle: 'Group Companies',
    groupCount: '{count} companies in India and abroad',
    tabsLabel: 'Company groups',
    all: 'All',
    domestic: 'Domestic',
    international: 'International',
    epc: 'EPC Companies',
    engineering: 'Engineering',
    manufacturing: 'Manufacturing',
    construction: 'Services – Construction',
    om: 'Services – O＆M',
    external: 'External Services',
    marketing: 'Marketing',
    ctaTitle: 'Interested in partnering with Tenaro?',
    ctaText: 'We are always open to reliable manufacturing, engineering and supply partners across India and international markets.',
    ctaButton: 'Get in Touch',
  },

  // ---- Products & Solutions ----
  products: {
    title: 'Products and Solutions',
    lead: 'Nine capability verticals under one roof, combining engineering, manufacturing, EPC contracting, procurement and global supply.',
    tabsLabel: 'Capability verticals',
    vertical: 'Vertical {n} <span>of {total}</span>',
    next: 'Next: {name}',
    verticals: [
      {
        title: 'Multidisciplinary Engineering, Simulation ＆ BIM',
        short: 'Engineering ＆ BIM',
        sub: 'Mechanical, piping, structural, electrical and advanced analysis engineering for boilers, process plants and industrial infrastructure.',
        items: [
          'Mechanical ＆ Thermal Engineering',
          'Piping Engineering ＆ Stress Analysis',
          'Civil, Structural ＆ Reinforcement Engineering',
          'Advanced Engineering Analysis (FEA ＆ CFD)',
          'Electrical, Instrumentation ＆ Control Engineering',
          'Specialised Non-Plant Infrastructure ＆ Renewable Structural Design',
        ],
      },
      {
        title: 'Heavy Manufacturing ＆ Certified Pressure Equipment and Vessels',
        short: 'Heavy Manufacturing',
        sub: 'Boiler pressure parts, certified pressure equipment, precision components and fabricated auxiliaries, fabricated to Indian Boiler Regulations (IBR).',
        items: [
          'Heavy ＆ Light Structural Steel Fabrication',
          'Boiler Pressure Parts ＆ Steam Generation Components',
          'Pressure Classification ＆ Compliance',
          'Precision Machining ＆ Industrial Hardware',
          'Industrial Fans, Blowers ＆ Air Movement Systems',
          'Fabricated Industrial Equipment ＆ Auxiliaries',
        ],
      },
      {
        title: 'Turnkey EPC, Energy, Biofuels ＆ Waste-to-Energy',
        short: 'Turnkey EPC ＆ Energy',
        sub: 'Turnkey thermal and captive power plants up to 15 MW and industrial boilers from 10 to 150 TPH, through erection, testing, commissioning and operational support.',
        items: [
          'Thermal Power and Captive Power Plants',
          'Industrial Boilers and Cogeneration Systems',
          'Sugar Mill Engineering and Processing Plants',
          'Bio-Ethanol and Distillery Engineering',
          'Municipal Solid Waste ＆ Waste-to-Energy Systems',
        ],
      },
      {
        title: 'Civil ＆ Ground Engineering, Heavy Erection ＆ Rigging',
        short: 'Civil ＆ Erection',
        sub: 'Foundations and excavation systems developed for industrial loads, ground conditions and practical site access, with heavy erection and piping installation.',
        items: [
          'Ground Engineering and Civil Substructures',
          'Heavy Equipment Erection and Rigging',
          'Structural Steel and Pre-Engineered Buildings',
          'High-Pressure Process Piping Installation',
        ],
      },
      {
        title: 'Plant Revamping, Modernisation ＆ Emissions Retrofits',
        short: 'Revamping ＆ Retrofits',
        sub: 'Targeted upgrades that address changing fuel requirements, constrained steam output, aging equipment and tightening emissions obligations.',
        items: [
          'Fuel Conversion and Combustion System Retrofits',
          'Boiler Capacity Enhancement and Thermal Upgrades',
          'Air Pollution Control and Environmental Retrofits',
        ],
      },
      {
        title: 'Operations, Maintenance ＆ Plant Field Services',
        short: 'O＆M ＆ Field Services',
        sub: 'Long-term O＆M, planned shutdowns, emergency repairs, technical audits and field services for safe, dependable operation.',
        items: [
          'Comprehensive Plant Operations and Maintenance',
          'Plant Shutdowns and Turnaround Management',
          'Technical Audits and Reliability Engineering',
          'Technical Workforce Supply ＆ Mobilisation',
        ],
      },
      {
        title: 'Strategic Sourcing, Specialty Materials ＆ Project Logistics',
        short: 'Sourcing ＆ Logistics',
        sub: 'Technical buying, specialist distribution, supplier coordination and project logistics that bridge procurement and site delivery.',
        items: [
          'Industrial Procurement and Bought-Out Equipment',
          'Specialty Welding Consumables',
          'Industrial Lubricants',
          'Heavy Cargo and International Project Logistics',
        ],
      },
      {
        title: 'Quality Assurance, Third-Party Inspection ＆ NDT',
        short: 'QA, Inspection ＆ NDT',
        sub: 'Quality management aligned with ISO 9001, 14001 and 45001, with non-destructive testing, pressure testing and inspection at every stage.',
        items: ['Quality Management and Compliance', 'Non-Destructive Testing', 'Pressure Testing and Third-Party Inspection'],
      },
      {
        title: 'Industrial Staffing, Technical Recruitment ＆ Global Deputation',
        short: 'Staffing ＆ Deputation',
        sub: 'Permanent, contractual and temporary recruitment, trade-tested crews and workforce deputation for EPC, power and industrial projects.',
        items: [
          'Corporate and Technical Staffing Solutions',
          'Domestic and International Workforce Deputation',
          'Workforce Deployment and Project Support',
        ],
      },
    ],
    modelsKicker: 'Engagement models',
    modelsTitle: 'Flexible ways to work with us',
    models: [
      { title: 'Turnkey EPC', text: 'Complete responsibility from engineering and procurement to construction and commissioning.' },
      {
        title: 'Balance of Scope',
        text: 'Execution of defined project packages such as mechanical, procurement or supply scopes within a larger EPC framework.',
      },
      {
        title: 'Trading ＆ Supply',
        text: 'Cross-border supply of equipment and materials by leveraging supplier networks, pricing advantages and logistics coordination.',
      },
    ],
    statement: 'At Tenaro, our solutions are defined by <span>clarity in scope, strength in sourcing</span> and discipline in execution.',
  },

  // ---- Services ----
  services: {
    title: 'Integrated Solutions. Absolute Precision.',
    lead: 'A comprehensive suite of engineering and commercial services designed to navigate the complexities of modern industrial projects.',
    intro:
      '<strong>Tenaro Global</strong> provides a comprehensive suite of engineering and commercial services designed to navigate the complexities of modern industrial projects. From the initial blueprint to final commissioning, we provide a unified framework that ensures cost efficiency, safety and global standards of excellence.',
    items: [
      {
        nav: 'Turnkey EPC',
        title: 'Turnkey EPC Execution',
        sub: 'One Partner. Zero Complexity.',
        body: 'Our <strong>Engineering, Procurement and Construction (EPC) model</strong> is built on the principle of ‘Single Point Responsibility.’ We manage the entire project lifecycle, absorbing the logistical and technical risks so our clients don’t have to. By integrating every phase, from feasibility studies to final handover, we deliver seamless execution with a focus on ‘Concept to Commissioning’ speed.',
        list: ['Full Project Lifecycle Management', 'Single Point of Contact for Stakeholders', 'Rigorous Risk Mitigation ＆ Compliance'],
      },
      {
        nav: 'Engineering',
        title: 'Value Driven Engineering',
        sub: 'Designing for Real World Performance.',
        body: 'At Tenaro, engineering is more than just drafting; it is about optimization. We bridge the gap between theoretical design and site-ready execution. Our technical team focuses on ‘Value Engineering’, identifying cost-saving opportunities in the design phase that reduce material waste and energy consumption without sacrificing structural integrity.',
        list: ['Basic ＆ Detailed Engineering Packages', 'Technical Feasibility ＆ System Integration', 'Process Optimization for Industrial Efficiency'],
      },
      {
        nav: 'Global Sourcing',
        title: 'Strategic Global Sourcing',
        sub: 'Global Reach. Local Cost Advantage.',
        body: 'Leveraging our deep roots in the Dehu Group’s supply chain history, Tenaro Global provides a strategic advantage in material acquisition. We tap into a vetted international network of suppliers to source high-spec equipment and raw materials. Our procurement strategy is built on ‘Price Arbitrage’, finding the best global value to ensure your project stays under budget.',
        list: ['Vetted International Vendor Network', 'Quality Inspection ＆ Factory Acceptance Tests (FAT)', 'Global Logistics ＆ Customs Coordination'],
      },
      {
        nav: 'Construction',
        title: 'Precision Construction ＆ Management',
        sub: 'On Schedule. On Budget. Beyond Safety Standards.',
        body: 'Site execution is where the plan meets the ground. Tenaro’s construction management team prioritises ground mobilisation, safety and the schedule. We deploy agile on-ground coordination to manage labour, machinery and logistics resources. Our goal is a zero-accident workplace and a build that meets every structural objective.',
        list: ['On-Site Installation Supervision', 'Erection ＆ Commissioning of Industrial Units', 'Strict HSE (Health, Safety, Environment) Protocols'],
      },
      {
        nav: 'Trade ＆ Commerce',
        title: 'Strategic Trade ＆ Commercial Bridges',
        sub: 'Efficient Flows for Global Markets.',
        body: 'Beyond physical construction, Tenaro Global acts as a commercial bridge. We identify cross-border trade opportunities, leveraging supply chain efficiency to create value. By managing the complexities of international trade, we enable the smooth flow of industrial goods and materials between India, the Middle East and Africa.',
        list: ['Cross-Border Market Identification', 'Supply Chain Optimization ＆ Arbitrage', 'Strategic Outsourcing Solutions'],
      },
    ],
    cards: [
      { title: 'Global Connectors', text: 'Quality inspection ＆ Factory Acceptance Tests (FAT).' },
      { title: 'Global Logistics', text: 'Logistics and customs coordination for every consignment.' },
      { title: 'Global Connectivity', text: 'Built on our deep roots in the Dehu Group’s supply chain history.' },
      { title: 'Currency Strategy', text: 'A procurement strategy built on ‘Price Arbitrage’.' },
    ],
    ctaTitle: 'Need a partner for your next project?',
  },

  // ---- Career ----
  career: {
    title1: 'Innovate. Build.',
    title2: 'Lead the Future.',
    lead: 'Join a legacy of engineering excellence. At Tenaro Global, we don’t just offer jobs; we offer the platform to engineer global change.',
    explore: 'Why Join Tenaro',
    resume: 'Submit Your Resume',
    whyKicker: 'Why Tenaro?',
    whyTitle: 'Why Build Your Career with Tenaro Global?',
    why: [
      { title: 'Global Impact', text: 'Work on multi-sector EPC projects across India, the Middle East and Africa.' },
      { title: 'Deep-Rooted DNA', text: 'Benefit from the technical heritage of Dehu Engineering while working at modern speed.' },
      { title: 'Continuous Growth', text: 'Mentorship programs and hands-on exposure to modern project management tools.' },
      { title: 'Integrity First', text: 'A culture built on transparency, precision and absolute project safety.' },
    ],
    lifeKicker: 'Life at Tenaro',
    lifeTitle: 'More Than Just Engineering.',
    lifeText:
      'Life at Tenaro is about collaboration. We celebrate milestones, encourage first-principles thinking and ensure a healthy work-life balance. Whether it’s a site celebration or a technical brainstorming session, you are part of a family.',
    carousel: 'carousel',
    slide: 'Slide {n} of {total}',
    goToSlide: 'Go to slide {n}',
    prevSlide: 'Previous slide',
    nextSlide: 'Next slide',
    photos: ['Industrial plant site', 'Boiler and process plant structure', 'Tenaro site work', 'Power plant structure'],
    wll: 'Work <span>·</span> Live <span>·</span> Learn',
    trainingKicker: 'Training ＆ Internships',
    trainingTitle: 'Empowering Future Innovators.',
    training: [
      { title: 'For Freshers', text: 'A three-month structured internship covering P＆IDs, project planning and site coordination.' },
      { title: 'For Professionals', text: 'Advanced training in EPC execution and global strategic sourcing.' },
    ],
    stepsKicker: 'Hiring Process',
    stepsTitle: 'Our Simple 3-Step Process',
    steps: [
      { title: 'Apply', text: 'Email your CV to our HR team.' },
      { title: 'Connect', text: 'Technical ＆ aptitude interview with the department head.' },
      { title: 'Join', text: 'Onboarding and project orientation.' },
    ],
    ctaTitle: "Don't see a role that fits?",
    ctaText:
      'We are always looking for passionate talent. Send your resume to our HR team at {email} and we’ll reach out when the right opportunity arises.',
  },

  // ---- Contact: downloads ----
  downloads: {
    title: 'Downloads',
    lead: 'Company profile, brochure and documents to share with your team.',
    button: 'Download PDF',
    docs: {
      'master-brochure': 'Tenaro Master Brochure 2026',
      'complete-profile': 'Tenaro Complete Profile',
      'industrial-supply': 'Industrial Supply Solutions',
      'supply-solutions': 'Complete Industrial Supply Solutions',
      'sugar-distillery': 'Sugar ＆ Distillery Plant Solutions',
    },
  },

  // ---- Company pages (/our-global-presence/<slug>) ----
  companies: {
    usa: {
      country: 'United States of America',
      photoAlt: 'JEA Northside Generating Station, Jacksonville, Florida',
      intro: [
        'Tenaro Global USA LLC was established in Jacksonville, Florida, to develop commercial and technical relationships with American equipment manufacturers, engineering companies and industrial contractors.',
        'The company focuses on helping clients extend their engineering and manufacturing capacity through specialised outsourcing, contract manufacturing and international procurement arrangements.',
        'By working with the wider Tenaro network, American businesses can access additional technical resources and manufacturing capabilities without necessarily expanding their own production infrastructure. Engagements can range from individual engineered components to recurring manufacturing requirements and defined project packages.',
      ],
      activities: [
        {
          title: 'Engineering Outsourcing',
          text: 'Project-based engineering support covering mechanical and thermal design, structural detailing, piping engineering, plant modelling, electrical and instrumentation engineering and advanced simulation.',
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
        'Original Equipment Manufacturers (OEMs)',
        'Heavy Engineering ＆ Industrial Manufacturing',
        'Thermal ＆ Captive Power Generation',
        'Oil ＆ Gas',
        'Chemicals ＆ Petrochemicals',
        'Waste-to-Energy ＆ Biomass',
        'Industrial Machinery ＆ Equipment',
      ],
    },
    canada: {
      country: 'Canada',
      photoAlt: 'Steel mill in Hamilton, Ontario',
      intro: [
        "Tenaro Global Canada Inc was established in Ontario to develop Tenaro's engineering and industrial business presence in Canada.",
        'The company focuses on supporting engineering consultancies, construction contractors, industrial plant owners and equipment manufacturers with specialised engineering resources, contract manufacturing and technical project support.',
        'Its purpose is to provide Canadian businesses with access to complementary technical and manufacturing capabilities, whether for new infrastructure development, industrial expansion or the modernisation of existing assets.',
      ],
      activities: [
        {
          title: 'Multidisciplinary Engineering ＆ BIM',
          text: 'Civil and structural engineering, reinforcement detailing, mechanical and piping engineering, 3D modelling, Building Information Modelling (BIM) and advanced engineering analysis using FEA and CFD.',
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
        'Civil Engineering ＆ Infrastructure',
        'Industrial Construction',
        'Power Generation ＆ Industrial Utilities',
        'Heavy Engineering ＆ Metals',
        'Renewable Energy Infrastructure',
        'Industrial Water ＆ Wastewater Management',
        'Process Industries',
      ],
    },
    germany: {
      country: 'Germany',
      photoAlt: 'BASF chemical site, Ludwigshafen, Germany',
      intro: [
        "Tenaro Global UG was established in Frankfurt to develop industrial and technological partnerships between European businesses and Tenaro's international network.",
        "The company's purpose is twofold: to introduce Tenaro's engineering and manufacturing capabilities to European businesses, and to develop relationships with European technology providers and equipment manufacturers seeking opportunities in international industrial markets.",
        'Through technical collaboration, complementary manufacturing arrangements and joint project development, Tenaro Global UG seeks to build long-term commercial relationships that create value for both European and international partners.',
      ],
      activities: [
        {
          title: 'Technology ＆ Industrial Partnerships',
          text: 'Development of collaborative arrangements with technology developers, specialised equipment manufacturers and engineering companies for international industrial projects.',
        },
        {
          title: 'International Market Development',
          text: "Supporting European industrial businesses in identifying project opportunities, developing commercial relationships and accessing complementary execution resources across Tenaro's international network.",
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
        'Industrial Technology ＆ Machinery',
        'Heavy Engineering ＆ Precision Manufacturing',
        'Environmental ＆ Emission Control Technologies',
        'Waste-to-Energy ＆ Biomass',
        'Power Generation ＆ Energy Efficiency',
        'Industrial Automation ＆ Control Systems',
        'Chemical ＆ Process Engineering',
      ],
    },
    uae: {
      country: 'United Arab Emirates',
      photoAlt: 'Refinery at Ruwais, United Arab Emirates',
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
        'Oil ＆ Gas',
        'Chemicals ＆ Petrochemicals',
        'Power Generation ＆ Industrial Utilities',
        'EPC ＆ Industrial Construction',
        'Heavy Engineering ＆ Metals',
        'Industrial Water ＆ Wastewater Infrastructure',
        'Industrial Maintenance ＆ Plant Turnarounds',
      ],
    },
  },
};

export default en;
