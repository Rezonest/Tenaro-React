// DRAFT – needs native review
// Spanish (es) strings. Mirrors the keys of en.js: translate the values, never the keys.
// Keep {placeholders} and <em>/<strong>/<span> tags intact. Missing keys fall back to English.

const es = {
  // ---- Common ----
  'common.learnMore': 'Más información',
  'common.submitEnquiry': 'Enviar una consulta',
  'common.brochure': 'Folleto',
  'common.downloadBrochure': 'Descargar folleto',
  'common.certifications': 'Certificaciones',
  'company.blurb':
    'Una empresa multisectorial de Ingeniería, Compras y Construcción que ofrece una ejecución eficiente de proyectos y soluciones comerciales estratégicas en los mercados globales.',

  // ---- Main navigation ----
  'nav.home': 'Inicio',
  'nav.about': 'Quiénes somos',
  'nav.globalPresence': 'Presencia global',
  'nav.products': 'Productos y soluciones',
  'nav.services': 'Servicios',
  'nav.career': 'Empleo',
  'nav.contact': 'Contacto',

  // ---- About Us sub-menu ----
  'about.companyProfile': 'Perfil de la empresa',
  'about.companyProfile.note': 'Quiénes somos y qué hacemos',
  'about.missionVision': 'Nuestra misión y visión',
  'about.missionVision.note': 'Hacia dónde vamos',
  'about.legacy': 'Nuestro legado',
  'about.legacy.note': 'Una extensión estratégica del Grupo Dehu',
  'about.management': 'Dirección',
  'about.management.note': 'Las personas que lideran Tenaro',
  'about.certifications': 'Certificaciones',
  'about.certifications.note': 'ISO 9001, 14001 y 45001',
  'about.partners': 'Nuestros socios',
  'about.partners.note': 'Nuestro ecosistema industrial',
  'about.globalPresence': 'Nuestra presencia global',

  // ---- Our Global Presence page ----
  'globalPresence.kicker': 'Nuestra presencia global',
  'globalPresence.title': 'Una <span>red de ingeniería</span> verdaderamente global',
  'globalPresence.lead':
    'Una red mundial que ofrece excelencia en ingeniería en mercados clave. Haga clic en cualquier marcador para ver las empresas de esa ubicación.',
  'globalPresence.pinLabel': '{location} - ver empresas',
  'globalPresence.close': 'Cerrar',
  'meta.globalPresence.title': 'Nuestra presencia global',
  'meta.globalPresence.description': 'Una red mundial que ofrece excelencia en ingeniería en mercados clave.',
  'globalPresence.viewPage': 'Ver página de la empresa',
  'globalPresence.byRegion': 'Nuestras empresas por región',
  'globalPresence.region.americas': 'América',
  'globalPresence.region.europe': 'Europa',
  'globalPresence.region.mea': 'Oriente Medio y África',
  'globalPresence.region.apac': 'Asia-Pacífico',
  'globalPresence.companies': '{count} empresas',
  'globalPresence.opensWebsite': '(abre el sitio web de la empresa en una pestaña nueva)',

  // ---- Company pages (/our-global-presence/<slug>); the company text itself is in src/i18n/pages ----
  'company.activities': 'Actividades comerciales',
  'company.focus': 'Sectores industriales clave',
  'company.info': 'Información de la empresa',
  'company.address': 'Domicilio social',
  'company.email': 'Correo electrónico',
  'meta.companyUsa.title': 'Tenaro Global USA LLC',
  'meta.companyUsa.description': 'Tenaro Global USA LLC es una empresa establecida en Jacksonville, Florida, Estados Unidos.',
  'meta.companyCanada.title': 'Tenaro Global Canada Inc',
  'meta.companyCanada.description': 'Tenaro Global Canada Inc es una empresa establecida en Brampton, Ontario, Canadá.',
  'meta.companyGermany.title': 'Tenaro Global UG',
  'meta.companyGermany.description': 'Tenaro Global UG es una empresa establecida en Fráncfort, Alemania.',
  'meta.companyUae.title': 'Tenaro Global UAE LLC',
  'meta.companyUae.description': 'Tenaro Global UAE LLC es una empresa establecida en los Emiratos Árabes Unidos.',

  // ---- Certification names (codes stay untranslated) ----
  'cert.qms': 'Sistema de Gestión de la Calidad',
  'cert.ems': 'Sistema de Gestión Ambiental',
  'cert.ohs': 'Sistema de Gestión de la Seguridad y Salud en el Trabajo',

  // ---- Office hours ----
  'hours.weekdays': 'Lunes – sábado: 9:00 – 18:00',
  'hours.weekdaysShort': 'Lun – sáb: 9:00 – 18:00',
  'hours.sunday': 'Domingo — Cerrado',
  'hours.timezone': 'Zona horaria: IST (UTC+5:30)',

  // ---- Header ----
  'header.skipToContent': 'Saltar al contenido',
  'header.homeLink': '{name} – Inicio',
  'header.primaryNav': 'Principal',
  'header.menu': 'Menú',
  'header.openMenu': 'Abrir menú',
  'header.closeMenu': 'Cerrar menú',
  'header.enquireNow': 'Consultar ahora',
  'header.language': 'Idioma',

  // ---- Footer ----
  'footer.linksTitle': 'Enlaces rápidos',
  'footer.aboutTitle': 'Quiénes somos',
  'footer.followTitle': 'Síganos',
  'footer.contactTitle': 'Contacto',
  'footer.address': '{address}, India.',
  'footer.copyright': '© Copyright <strong>{name}</strong> 2026. Todos los derechos reservados.',
  'footer.disclaimer': 'Aviso legal',
  'footer.privacy': 'Política de privacidad',
  'footer.websiteBy': 'Sitio web por',

  // ---- Closing call-to-action band (defaults) ----
  'cta.title': '¿Tiene un proyecto en mente?',
  'cta.text': 'Cuéntenos el alcance. Nuestro equipo le responderá con una propuesta clara y orientada a la ejecución.',

  // ---- Home: hero ----
  'home.hero.title': 'Del concepto a la puesta en marcha, con <em>rapidez, precisión y claridad.</em>',
  'home.hero.lead':
    'Somos una empresa multisectorial de Ingeniería, Compras y Construcción que ofrece una ejecución eficiente de proyectos y soluciones comerciales estratégicas en los mercados globales.',
  'home.hero.ctaCapabilities': 'Descubra nuestras capacidades',

  // ---- Home: key facts under the hero ----
  'home.facts.est.title': 'Fundada en 2026',
  'home.facts.est.text': 'Con el apoyo del Grupo Dehu',
  'home.facts.reach.title': 'Presencia en 11 ubicaciones globales',

  // ---- Home: who we are ----
  'home.intro.title': 'Llevamos los proyectos del concepto a la puesta en marcha.',
  'home.intro.statement':
    'Centrados en ofrecer una ejecución eficiente de proyectos y soluciones comerciales estratégicas en los mercados globales.',
  'home.intro.linkProfile': 'Perfil de la empresa',
  'home.intro.linkLegacy': 'Nuestro legado',
  'home.intro.imageAlt': 'Equipo de obra de Tenaro Global en una planta industrial',

  // ---- Home: key capabilities ----
  'home.caps.kicker': 'Qué hacemos',
  'home.caps.title': 'Capacidades clave',
  'home.caps.lead':
    'Nueve capacidades integradas bajo un mismo techo, para que cada proyecto avance del plano a la entrega con un único socio responsable.',
  'home.caps.eng.title': 'Ingeniería multidisciplinar, simulación y BIM',
  'home.caps.eng.text':
    'Diseño multidisciplinar, simulación y modelado BIM para planificar los proyectos antes de llegar a obra.',
  'home.caps.mfg.title': 'Fabricación pesada y equipos y recipientes a presión certificados',
  'home.caps.mfg.text':
    'Fabricación pesada de equipos y recipientes a presión certificados para clientes industriales.',
  'home.caps.epc.title': 'EPC llave en mano, energía, biocombustibles y valorización energética de residuos',
  'home.caps.epc.text':
    'Ejecución EPC llave en mano en proyectos de energía, biocombustibles y valorización energética de residuos, desde el diseño hasta la puesta en marcha.',
  'home.caps.civil.title': 'Obra civil y de terreno, montaje pesado e izado',
  'home.caps.civil.text':
    'Obra civil y de terreno, montaje pesado e izado, ejecutados en obra con un único equipo.',
  'home.caps.revamp.title': 'Revamping de plantas, modernización y retrofit de emisiones',
  'home.caps.revamp.text':
    'Revamping y modernización de plantas existentes, incluidos los retrofits de emisiones.',
  'home.caps.ops.title': 'Operación, mantenimiento y servicios de campo en planta',
  'home.caps.ops.text':
    'Operación, mantenimiento y servicios de campo que mantienen las plantas en marcha tras la entrega.',
  'home.caps.sourcing.title': 'Abastecimiento estratégico, materiales especiales y logística de proyectos',
  'home.caps.sourcing.text':
    'Abastecimiento estratégico de materiales especiales, llevados a obra mediante una logística de proyecto gestionada.',
  'home.caps.qa.title': 'Aseguramiento de calidad, inspección de terceros y END',
  'home.caps.qa.text':
    'Aseguramiento de calidad, inspección de terceros y ensayos no destructivos (END) en cada etapa.',
  'home.caps.staffing.title': 'Personal industrial, reclutamiento técnico y desplazamiento internacional',
  'home.caps.staffing.text':
    'Personal industrial, reclutamiento técnico y desplazamiento internacional de profesionales cualificados a obras.',

  // ---- Home: global presence ----
  'home.presence.kicker': 'Presencia global',
  'home.presence.title': 'Conectamos la capacidad de ingeniería con las oportunidades del mercado.',
  'home.presence.note':
    'Con oficinas y centros asociados en seis continentes, desde Norteamérica y Europa hasta Oceanía, Tenaro lleva los estándares internacionales de ingeniería directamente a las regiones en las que trabajamos. Al unir la experiencia local dedicada con una red global cohesionada, ofrecemos una ejecución fiable y sólida allí donde operan nuestros clientes.',

  // ---- Home: sectors ----
  'home.sectors.kicker': 'Sectores que atendemos',
  'home.sectors.title': 'Industrias y sectores atendidos',
  'home.sectors.lead':
    'Nuestras capacidades aportan más valor allí donde el rendimiento de los equipos, la fiabilidad operativa y una ejecución exitosa deben ir de la mano.',
  'home.sectors.thermal.title': 'Generación térmica y de autoconsumo',
  'home.sectors.thermal.text':
    'Calderas industriales, plantas de generación para autoconsumo, paquetes de cogeneración, partes a presión de calderas, sistemas auxiliares de turbinas y apoyo operativo para servicios de energía y vapor.',
  'home.sectors.wte.title': 'Valorización energética de residuos y biomasa',
  'home.sectors.wte.text':
    'Procesamiento de residuos sólidos urbanos, preparación y combustión de CDR, sistemas energéticos alimentados con biomasa y residuos agrícolas, y los controles ambientales asociados.',
  'home.sectors.sugar.title': 'Ingenios azucareros y destilerías de etanol',
  'home.sectors.sugar.text':
    'Preparación y molienda de caña de azúcar, evaporación y cristalización de jugos, servicios de destilación, infraestructura de etanol y mejoras integradas de eficiencia energética.',
  'home.sectors.chem.title': 'Química y petroquímica',
  'home.sectors.chem.text':
    'Recipientes, intercambiadores de calor y tanques diseñados a medida, tuberías de proceso, instrumentación, redes de servicios e integración completa de equipos.',
  'home.sectors.heavy.title': 'Ingeniería pesada y metalurgia',
  'home.sectors.heavy.text':
    'Fabricación de estructuras, montaje de equipos, integración mecánica, servicios para plantas siderúrgicas y equipos especializados para procesos industriales.',
  'home.sectors.apc.title': 'Control de la contaminación atmosférica',
  'home.sectors.apc.text':
    'Electrofiltros (ESP), filtros de mangas, desulfuración de gases de combustión, tecnologías de reducción de NOx, retrofits de control de emisiones y gestión de gases de escape industriales.',
  'home.sectors.water.title': 'Infraestructura de agua y aguas residuales industriales',
  'home.sectors.water.text':
    'Manejo de agua industrial, infraestructura de tratamiento de aguas residuales, integración de vertido cero (ZLD), servicios de proceso y sistemas de tuberías asociados.',
  'home.sectors.nuclear.title': 'Servicios nucleares y de defensa',
  'home.sectors.nuclear.text':
    'Ingeniería especializada, fabricación de precisión e infraestructura de servicios industriales, sujetas a las cualificaciones del cliente, las aprobaciones del proyecto y los requisitos legales aplicables.',
  // Nombres de sector anteriores, aún usados para etiquetar los casos de proyecto (CaseStudy.sector)
  'home.sectors.energy.title': 'Energía',
  'home.sectors.oilGas.title': 'Petróleo y gas',
  'home.sectors.process.title': 'Industrias de proceso',

  // ---- Home: why Tenaro ----
  'home.why.kicker': 'Por qué Tenaro',
  'home.why.title': 'Alcance global. Precisión personalizada.',
  'home.why.lead': 'La estabilidad de un grupo de ingeniería consolidado, la rapidez de un equipo global ágil.',
  'home.why.imageAlt': 'Gran obra de construcción industrial con grúas torre',
  'home.why.agility.title': 'Respuesta rápida',
  'home.why.agility.text':
    'Los grandes contratistas suelen necesitar varios niveles de aprobación antes de cambiar nada en obra. Nosotros mantenemos una toma de decisiones ágil, de modo que, cuando surge un problema, las personas que pueden resolverlo ya están implicadas. Así los proyectos siguen avanzando, incluso cuando el trabajo es complejo.',
  'home.why.legacy.title': 'Parte del Grupo Dehu',
  'home.why.legacy.text':
    'Puede que Tenaro Global sea un nombre nuevo para algunos clientes, pero nuestra trayectoria técnica se remonta a décadas atrás a través de Dehu Engineering. Usted obtiene la estabilidad de una empresa consolidada y un equipo abierto a nuevas ideas.',
  'home.why.precision.title': 'Rigor en cada etapa',
  'home.why.precision.text':
    'Realizamos controles de QA y QC durante todo el ciclo de vida EPC. También seguimos de cerca el calendario y buscamos mejoras técnicas a medida que avanza el trabajo, para que cada proyecto cumpla las normas internacionales de seguridad y rendimiento.',

  // ---- Home: why international clients choose Tenaro ----
  'home.intlWhy.kicker': 'Para clientes internacionales',
  'home.intlWhy.title': 'Por qué los clientes internacionales eligen Tenaro',
  'home.intlWhy.heritage.title': 'El legado del Grupo Dehu',
  'home.intlWhy.heritage.text':
    '19+ años de experiencia, respaldados por la tradición técnica de Dehu Engineering y la estabilidad de un grupo de ingeniería consolidado.',
  'home.intlWhy.compliance.title': 'Cumplimiento certificado',
  'home.intlWhy.compliance.text':
    'Nuestros sistemas de gestión de la calidad, ambiental y de seguridad y salud en el trabajo están certificados según normas internacionales.',

  // ---- About Us: leadership ----

  // ---- Services: standards & codes ----
  'standards.kicker': 'Calidad',
  'standards.title': 'Normas y códigos que aplicamos',
  'standards.lead': 'Normas de ingeniería, de producto y del sector aplicadas en nuestros proyectos.',
  'standards.certified': '(certificada)',

  // ---- Home: credentials strip ----
  'home.creds.title': 'Nuestras credenciales en el sector',
  'home.creds.text': 'Cumplimos las normas internacionales más exigentes de calidad y seguridad.',
  'home.creds.link': 'Ver certificados',

  // ---- Global presence map ----
  'map.aria':
    'Mapa de la red de Tenaro Global: sede central en Pune, India, con rutas a {count} oficinas y centros asociados en América, Europa, Oriente Medio, África y Asia-Pacífico.',
  'map.hq.name': 'Pune, India',
  'map.hq.note': 'Sede central',
  'map.filterGroup': 'Filtrar por región',
  'map.allRegions': 'Todas las regiones',
  'map.allLocations': 'Todas las ubicaciones',
  'map.region.eu': 'Europa',
  'map.region.me': 'Oriente Medio',
  'map.region.af': 'África',
  'map.region.am': 'América',
  'map.region.ap': 'Asia-Pacífico',
  'map.country.SA': 'Arabia Saudí',
  'map.country.AE': 'Emiratos Árabes Unidos',
  'map.country.OM': 'Omán',
  'map.country.YE': 'Yemen',
  'map.country.NG': 'Nigeria',
  'map.country.ET': 'Etiopía',
  'map.country.KE': 'Kenia',
  'map.country.TZ': 'Tanzania',
  'map.country.MW': 'Malaui',
  'map.country.ZM': 'Zambia',
  'map.country.ZA': 'Sudáfrica',
  'map.country.US': 'Estados Unidos',
  'map.country.SG': 'Singapur',
  'map.country.AU': 'Australia',
  'map.country.IN': 'India',
  'map.viewGroup': 'Vista del mapa',
  'map.view.regional': 'Europa, África e India',
  'map.view.world': 'Mundo',
  'map.panel.hint': 'Seleccione una región, un marcador o un país para ver los detalles.',
  'map.panel.kicker': 'Región',
  'map.panel.close': 'Cerrar detalles de la región',
  'map.panel.countries': 'Países',
  'map.panel.partner': 'Socio: {name}',
  'map.panel.office': 'Oficina: {name}',
  'map.legend.office': 'Oficina de Tenaro',
  'map.legend.partner': 'Centro asociado',
  'map.panel.sectors': 'Sectores atendidos',
  'map.panel.scope': 'Alcance habitual',
  'map.panel.cta': 'Hable con nuestro equipo para esta región',

  // ---- Typical scope labels (region panels) ----
  'scope.turnkey': 'EPC llave en mano',
  'scope.balance': 'Alcance parcial (Balance of Scope)',
  'scope.trading': 'Comercio y suministro',

  // ---- Export & logistics strip ----
  'export.title': 'Apoyo en exportación y logística',
  'export.ports.title': 'Envíos desde puertos indios',
  'export.ports.text': 'Mercancías despachadas por vía marítima desde los principales puertos de la India hasta su puerto de destino.',
  'export.incoterms.title': 'Incoterms adaptados a su contrato',
  'export.incoterms.text': 'Ofertas en condiciones {incoterms} (Incoterms® 2020), acordadas pedido a pedido.',
  'export.docs.title': 'Documentación de exportación',
  'export.docs.text': 'Factura comercial, lista de bultos y certificado de origen preparados para el despacho aduanero.',
  'export.fat.title': 'Inspección previa al envío y FAT',
  'export.fat.text': 'Inspección y pruebas de aceptación en fábrica antes de que la mercancía salga del taller.',
  'export.tpi.title': 'Apoyo a la inspección por terceros',
  'export.tpi.text': 'Coordinación con la entidad de inspección que usted designe.',

  // ---- Case studies (Home) ----
  'cases.kicker': 'Referencias de proyectos',
  'cases.title': 'Proyectos seleccionados',
  'cases.lead': 'Una muestra del trabajo realizado para clientes en nuestros mercados.',
  'cases.scope': 'Alcance',
  'cases.outcome': 'Resultado',
  'cases.viewAll': 'Ver todos los proyectos',

  // ---- Projects page ----
  'nav.projects': 'Proyectos',
  'projects.title': 'Proyectos',
  'projects.lead': 'Referencias de proyectos en nuestros mercados de India, Oriente Medio, África y otros.',
  'projects.filterLabel': 'Filtrar proyectos por región',
  'projects.otherRegions': 'Otras regiones',
  'projects.count': '{count} proyectos mostrados',

  // ---- Client logo strip (Home) ----
  'logos.label': 'Logotipos de clientes',
  'logos.title': 'Clientes con los que hemos trabajado',
  'logos.pauseHint': 'Logotipos de clientes en desplazamiento. Pase el cursor o enfoque para pausar.',

  // ---- Quick-contact panel ----
  'chat.whatsapp': 'WhatsApp',
  'chat.whatsappMessage': 'Hola Tenaro, me gustaría hablar sobre un proyecto.',
  'common.newTab': '(se abre en una pestaña nueva)',
  'common.comma': ', ',
  'common.breadcrumb': 'Ruta de navegación',
  'chat.toTop': 'Volver arriba',
  'chat.dialog': 'Contactar con Tenaro Global',
  'chat.title': '¡Hola! ¿En qué podemos ayudarle?',
  'chat.hours': 'Lunes – sábado, 9:00 – 18:00 IST',
  'chat.call': 'Llámenos',
  'chat.email': 'Correo electrónico',
  'chat.open': 'Abrir contacto rápido',
  'chat.close': 'Cerrar contacto rápido',

  // ---- 404 page ----
  'notFound.code': 'Error 404',
  'notFound.title': 'Parece que esta página no existe.',
  'notFound.text': 'Parece que el enlace que le ha traído aquí era incorrecto.',
  'notFound.back': 'Volver al inicio',

  // ---- Contact page ----
  'contact.hero.title': 'Contacto',
  'contact.hero.lead':
    'Cuéntenos su proyecto, su necesidad de abastecimiento o su idea de colaboración. Le pondremos en contacto con el equipo adecuado.',
  'contact.cards.title': 'Póngase en contacto',
  'contact.cards.phone': 'Teléfonos de contacto',
  'contact.cards.email': 'Correo electrónico',
  'contact.cards.hours': 'Horario de atención',
  'contact.cards.office': 'Sede central',
  'contact.cards.address': '{address}, India.',
  'contact.form.title': 'Envíenos un mensaje',
  'contact.form.required': 'Los campos marcados con * son obligatorios.',
  'contact.form.first': 'Nombre',
  'contact.form.last': 'Apellidos',
  'contact.form.phone': 'Número de teléfono',
  'contact.form.email': 'Correo electrónico',
  'contact.form.company': 'Empresa',
  'contact.form.topic': 'Tipo de consulta',
  'contact.form.message': 'Mensaje',
  'contact.form.messagePlaceholder': 'Describa brevemente el alcance, la ubicación y los plazos',
  'contact.form.submit': 'Enviar',
  'contact.form.sending': 'Enviando…',
  'contact.form.sent': 'Gracias. Hemos recibido su consulta y nos pondremos en contacto con usted.',
  'contact.form.error': 'Lo sentimos, no se pudo enviar su mensaje. Inténtelo de nuevo más tarde o escríbanos a {email}.',
  'contact.topic.epc': 'Consulta sobre proyecto EPC',
  'contact.topic.procurement': 'Compras y abastecimiento',
  'contact.topic.trade': 'Comercio y suministro',
  'contact.topic.partnership': 'Colaboración',
  'contact.topic.careers': 'Empleo',
  'contact.topic.other': 'Otro',
  'contact.map.iframeTitle': '{name} en Google Maps',
  'contact.map.directions': 'Cómo llegar',
  'contact.map.show': 'Mostrar el mapa',
  'contact.map.note': 'El mapa es de Google. Al abrirlo, Google recibe su dirección IP y puede instalar cookies.',

  // ---- Contact form ----
  'contact.region.label': 'Región del proyecto',
  'contact.region.placeholder': 'Seleccione una región',
  'contact.region.in': 'India',
  'contact.region.other': 'Otra / no estoy seguro',
  'contact.country.label': 'País',
  'contact.country.placeholder': 'Seleccione su país',
  'contact.country.other': 'Otro',
  'contact.req.label': 'Necesidad',
  'contact.req.placeholder': 'Seleccione una necesidad',
  'contact.req.turnkey': 'EPC llave en mano',
  'contact.req.balance': 'Alcance parcial (Balance of Scope)',
  'contact.req.equipment': 'Suministro de equipos',
  'contact.req.sourcing': 'Abastecimiento y comercio',
  'contact.req.partnership': 'Colaboración',
  'map.country.GH': 'Ghana',
  'map.country.CA': 'Canadá',
  'map.country.BR': 'Brasil',
  'map.country.GT': 'Guatemala',
  'map.country.GB': 'Reino Unido',
  'map.country.DE': 'Alemania',
  'map.country.MY': 'Malasia',
  'map.country.TH': 'Tailandia',
  'map.country.PH': 'Filipinas',
  'map.country.LK': 'Sri Lanka',
  'map.country.ID': 'Indonesia',

  // ---- Page titles and meta descriptions ----
  'meta.titleTemplate': '{title} - Tenaro Global EPC Private Limited',
  'meta.home.title': 'Inicio',
  'meta.home.description':
    'Tenaro Global EPC Private Limited es una empresa multisectorial de Ingeniería, Compras y Construcción que ofrece ejecución de proyectos y soluciones comerciales estratégicas en India, Oriente Medio y África.',
  'meta.companyProfile.title': 'Perfil de la empresa',
  'meta.companyProfile.description':
    'Una empresa EPC multisectorial con una sólida experiencia técnica y comercial.',
  'meta.missionVision.title': 'Nuestra misión y visión',
  'meta.missionVision.description':
    'Sobre Tenaro Global EPC Private Limited: qué estamos construyendo y cómo pensamos lograrlo.',
  'meta.management.title': 'Dirección',
  'meta.management.description':
    'Conozca a la dirección de Tenaro Global EPC Private Limited: Kasiraj Ganapathy, presidente, y Rishi Kasiraj, director general.',
  'meta.legacy.title': 'Nuestro legado',
  'meta.legacy.description': 'Una extensión estratégica de las ambiciones internacionales del Grupo de Empresas Dehu.',
  'meta.certifications.title': 'Certificaciones',
  'meta.certifications.description':
    'Cumplimiento y calidad: cumplimos las normas internacionales más exigentes de calidad y seguridad. ISO 9001:2015, ISO 14001:2015 e ISO 45001:2018.',
  'meta.partners.title': 'Nuestros socios',
  'meta.partners.description':
    'Un ecosistema industrial sólido y fiable de socios fabricantes, colaboradores de ingeniería y redes de proveedores en India y en los mercados internacionales.',
  'meta.products.title': 'Productos y soluciones',
  'meta.products.description':
    'Soluciones por sector en energía, petróleo y gas e industrias de proceso, mediante una combinación de contratación EPC, compras y soluciones de suministro global.',
  'meta.services.title': 'Servicios',
  'meta.services.description':
    'Una gama completa de servicios de ingeniería y comerciales diseñada para afrontar la complejidad de los proyectos industriales modernos.',
  'meta.projects.title': 'Proyectos',
  'meta.projects.description': 'Referencias de proyectos en nuestros mercados de India, Oriente Medio, África y otros.',
  'meta.career.title': 'Empleo',
  'meta.career.description':
    'Únase a un legado de excelencia en ingeniería. En Tenaro Global no solo ofrecemos empleos; ofrecemos la plataforma para impulsar el cambio a escala global.',
  'meta.contact.title': 'Contacto',
  'meta.contact.description':
    'Cuéntenos su proyecto, su necesidad de abastecimiento o su idea de colaboración. Le pondremos en contacto con el equipo adecuado.',
  'meta.disclaimer.title': 'Aviso legal',
  'meta.disclaimer.description': 'Aviso legal del sitio web de Tenaro Global EPC Private Limited.',
  'meta.privacy.title': 'Política de privacidad',
  'meta.privacy.description': 'Política de privacidad de Tenaro Global EPC Private Limited.',
  'meta.notFound.title': 'Página no encontrada',
  'meta.notFound.description': 'No se ha encontrado la página que busca.',

  // ---- Contact: book a call ----
  'book.title': 'Reservar una llamada',
  'book.officeHours': 'Nuestro horario de oficina es de lunes a sábado, de 09:00 a 18:00, hora de la India (IST).',
  'book.yourTime': 'En su zona horaria ({tz}) equivale a',
  'book.sameZone': 'Coincide con su hora local.',
  'book.prevDay': '(empieza el día anterior para usted)',
  'book.nextDay': '(termina el día siguiente para usted)',
  'book.sundayClosed': 'Cerrado los domingos (hora de la India).',
  'book.requestCall': 'Solicitar una llamada por correo electrónico',
  'book.mailSubject': 'Solicitud de llamada desde el sitio web',
};

export default es;
