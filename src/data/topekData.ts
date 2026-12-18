export interface DivisionItem {
  id: string;
  number: number;
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  capabilities: string[];
  icon: string;
  image: string;
  link: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'civil-infrastructure' | 'gas-energy' | 'industrial-commercial' | 'specialized';
  categoryLabel: string;
  status: 'Ongoing' | 'Completed';
  image: string;
  galleryImages?: string[];
  client: string;
  scope: string;
  location: string;
  year?: string;
  featured: boolean;
  division?: string;
}

export interface DeliveryStage {
  step: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  icon: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  category: string;
  quantity: string;
  specifications: string;
  status: 'Operational' | 'Mobilized' | 'Under Maintenance';
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
  author: string;
}

export interface CertificationItem {
  title: string;
  category: string;
  number: string;
  description: string;
}

export const COMPANY_INFO = {
  name: 'TOPEK Construction Limited',
  shortName: 'TOPEK',
  cacNumber: 'RC: 1946874',
  foundedYear: '2022',
  tagline: 'Building Africa. Engineering the World.',
  secondaryTagline: 'Delivering Globally with Indigenous Engineering Precision',
  address: '6 Fadeyi Street, Off Obafemi Awolowo Way, Ikeja, Lagos, Nigeria.',
  phone: '+2348133797126',
  phoneDisplay: '+234 813 379 7126',
  altPhone: '+234 701 307 4843',
  email: 'info@topekconstructionltd.com',
  website: 'www.topekengineering.com',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61588741299134',
    linkedin: 'https://www.linkedin.com/in/topek-construction-limited-24b264425/',
    instagram: 'https://www.instagram.com/topekconstructionlimited/',
    x: 'https://x.com/TopekConst',
  },
  operatingCorridors: 'Lagos · Abuja · Northern Industrial Corridor · Niger Delta',
  about:
    'TOPEK Construction Limited (RC: 1946874) is a tier-one indigenous infrastructure, civil engineering, and specialized construction firm. Operating across 8 integrated divisions, we execute large-scale civil foundations, industrial processing complexes, high-pressure utility pipelines, commercial real estate, bespoke interiors, and overland heavy haulage with unyielding quality and zero-harm HSE standards.',
  history:
    'Incorporated under Nigerian law (RC 1946874) to consolidate and expand the capital construction operations of the TOPEK conglomerate, TOPEK Construction Limited combines seasoned engineering stewardship with a multi-million-dollar heavy machinery fleet. Our verified track record spans mission-critical infrastructure for multinationals and national titans including NNPC/NGML, BUA Cement, NIPCO Gas, Mangal Industries, and A.A. Rano.',
  vision:
    'To become Africa’s foremost integrated infrastructure builder, celebrated globally for structural durability, technological innovation, and uncompromised safety.',
  mission:
    'To build world-class civil, energy, and commercial infrastructure by leveraging multidisciplinary divisions, cutting-edge geomatics, certified indigenous master engineers, and seamless supply chain integration.',
  missionPoints: [
    'ZERO HARM: Preserve life and health of all workers, subcontractors, and communities through strict ISO 45001 safety controls.',
    'UNCOMPROMISED QUALITY: Build to international structural codes (BS, Eurocode, ASTM, API) with full material traceability.',
    'TIMELY DELIVERY: Deploy rapid mobilization frameworks and advanced project management to deliver ahead of milestones.',
    'ENVIRONMENTAL CONSERVATION: Minimize carbon and ecological footprints via modern low-emission fleet and green construction methodologies.'
  ],
  coreValues: [
    { letter: 'T', word: 'Teamwork', detail: 'Build strong synergy across civil, mechanical, structural, and architectural crafts.' },
    { letter: 'O', word: 'Optimism & Agility', detail: 'Resourceful problem solving and proactive mobilization across any Nigerian terrain.' },
    { letter: 'P', word: 'Probity', detail: 'Rigorous corporate governance, open-book cost engineering, and absolute integrity.' },
    { letter: 'E', word: 'Excellence', detail: 'High-tolerance structural execution, millimetre survey accuracy, and aesthetic prestige.' },
    { letter: 'K', word: 'Kaizen', detail: 'Continuous technological upgrading, workforce skill certification, and process refinement.' },
  ],
  stats: [
    { label: 'Major Verified Projects', value: '11+' },
    { label: 'Integrated Divisions', value: '8' },
    { label: 'Safe Man-Hours (LTI-Free)', value: '750k+' },
    { label: 'Construction and Heavy Equipment Units', value: '30+' },
    { label: 'Indigenous Ownership', value: '100%' },
  ]
};

export const NAVIGATION = [
  { label: 'Home', path: '/' },
  {
    label: 'About Us',
    path: '/who-we-are',
    children: [
      { label: 'Who We Are & Identity', path: '/who-we-are' },
      { label: 'Regulatory Accreditations & Licenses', path: '/certifications' },
      { label: 'Health, Safety & Environment (HSE)', path: '/hse-policy' },
      { label: 'Quality Policy Statement', path: '/quality-policy' },
      { label: 'News & Media Dispatches', path: '/news' },
      { label: 'Careers & Talent Pool', path: '/careers' },
    ]
  },
  {
    label: 'Services',
    path: '/services',
    columns: 2,
    children: [
      { label: '1. Construction & Civil Engineering', path: '/services#construction-civil-engineering' },
      { label: '2. Architecture, Surveying & Consultancy', path: '/services#architecture-surveying-consultancy' },
      { label: '3. Skilled Manpower & Specialist Trades', path: '/services#skilled-manpower-specialist-trades' },
      { label: '4. Real Estate & Property Development', path: '/services#real-estate-property-development' },
      { label: '5. Furniture, Interiors & Exterior Décor', path: '/services#furniture-interiors-exterior-decor' },
      { label: '6. General Procurement & Supplies', path: '/services#general-procurement-supplies' },
      { label: '7. Agriculture & Agro-Allied Infrastructure', path: '/services#agriculture-agro-allied' },
      { label: '8. Heavy Haulage & Logistics', path: '/services#heavy-haulage-logistics' },
    ]
  },
  {
    label: 'Projects',
    path: '/projects',
    children: [
      { label: 'All 13 Verified Projects', path: '/projects' },
      { label: 'Ongoing Flagship Works', path: '/projects?filter=Ongoing' },
      { label: 'Completed Portfolio', path: '/projects?filter=Completed' },
      { label: 'Distinguished Clients & Partners', path: '/clients' },
    ]
  },
  { label: 'Fleet', path: '/equipment' },
  { label: 'Contact', path: '/contact' },
];

export const HERO_SLIDES = [
  {
    id: 1,
    image: '/assets/projects/hero-foundation-works.jpg',
    lead: 'BUILDING A STRONGER TOMORROW',
    highlight: 'EPC Civil Excellence -',
    sub: 'Foundation Works',
    description:
      'Executing high-pressure civil/structural gas supply networks for NNPC/NGML, Mangal Cement, BUA Cement, and NIPCO across Nigeria.',
    ctaText: 'Inspect Ongoing Projects',
    ctaPath: '/projects?filter=Ongoing',
    secondaryCtaText: 'Request Consultation',
    secondaryCtaPath: '/contact',
    badge: 'BUILDING A STRONGER TOMORROW'
  },
  {
    id: 2,
    image: '/assets/projects/hero-tank-foundation.jpg',
    lead: 'NATIONWIDE CAPITAL INFRASTRUCTURE',
    highlight: 'Mega Industrial Plant -',
    sub: 'Tank Foundation',
    description:
      'Delivering 22 Storage Tanks for A.A. Rano Lubricant Oil Blending Plant.',
    ctaText: 'Explore 8 Divisions',
    ctaPath: '/services',
    secondaryCtaText: 'Request Consultation',
    secondaryCtaPath: '/contact',
    badge: '100% INDIGENOUS CAPACITY'
  },
  {
    id: 3,
    image: '/assets/projects/general/20241221_141500.jpg',
    lead: 'UNRIVALED OPERATIONAL CAPACITY',
    highlight: 'Skilled Manpower &',
    sub: 'Specialist Trades',
    description:
      'We deploy specialists across various trades including: Structural, Mechanical, and Electrical Engineers; Master Plumbers and Tilers; Certified Welders; Cladding and Waterproofing technicians.',
    ctaText: 'Inspect Equipment Fleet',
    ctaPath: '/equipment',
    secondaryCtaText: 'Request Consultation',
    secondaryCtaPath: '/contact',
    badge: 'CAC RC: 1946874'
  }
];

export const THREE_PILLARS = [
  {
    number: '01',
    title: 'ENVIRONMENT & ZERO HARM',
    text: 'A zero-compromise safety culture targeting 0 incidents. We proactively implement daily Job Hazard Analysis (JHA), strict PPE enforcement, and ecological remediation.',
    bgColor: 'bg-[#071B49]',
    image: '/assets/projects/pillar-environment-zero-harm.jpg',
    imageAlt: 'Safety & Environmental Standards'
  },
  {
    number: '02',
    title: 'DESIGN & INTEGRATED BUILD',
    text: 'Seamless delivery from 3D architectural CAD/BIM modeling and geotechnical site investigations to structural steel erection, precision casting, and MEP fit-out.',
    bgColor: 'bg-[#ED251D]',
    image: '/assets/projects/pillar-design-build.jpg',
    imageAlt: 'Integrated Design and Build'
  },
  {
    number: '03',
    title: 'ENGINEERING HEALTH & QUALITY',
    text: 'Continuous third-party non-destructive testing (NDT), concrete cube compressive break audits, and certified weld radiography ensuring 100-year structural lifespans.',
    bgColor: 'bg-[#142B78]',
    image: '/assets/projects/pillar-engineering-quality.jpg',
    imageAlt: 'Engineering Quality Testing'
  }
];

export const DIVISIONS: DivisionItem[] = [
  {
    id: 'div-1',
    number: 1,
    slug: 'construction-civil-engineering',
    title: 'Construction & Civil Engineering',
    subtitle: 'Industrial, Utility, Civic & Highway Infrastructure',
    shortDescription:
      'Turnkey civil engineering, heavy industrial foundation pads, high-tolerance concrete slabs, and municipal civic infrastructure.',
    fullDescription:
      'TOPEK Construction delivers major civil infrastructure projects with meticulous structural calculations, site supervision, and rigorous HSE adherence. We specialize in deep foundation piling, heavy machinery foundation pads, industrial warehouses, drainage networks, and high-pressure pipeline civil works across Nigeria.',
    capabilities: [
      'Heavy Reinforced Concrete Foundations & Slabs',
      'Industrial Warehouses & Steel Superstructures',
      'Highway, Access Road & Culvert Engineering',
      'Valve Pit & Pipeline Civil Support Structures',
      'Effluent Treatment & Drainage Civil Works',
    ],
    icon: 'Buildings',
    image: '/assets/projects/general/20241221_141500.jpg',
    link: '/services#construction-civil-engineering'
  },
  {
    id: 'div-2',
    number: 2,
    slug: 'architecture-surveying-consultancy',
    title: 'Architecture, Surveying & Consultancy',
    subtitle: '3D BIM Modeling, Geodetic Mapping & Feasibility',
    shortDescription:
      'Comprehensive architectural designs, topographic site surveys, environmental feasibility appraisals, and structural consultancy.',
    fullDescription:
      'We combine architectural ingenuity with technical precision. Using RTK GPS surveying, 3D laser mapping, and Revit/BIM modeling, our consultancy ensures constructibility, zoning compliance, and optimized material usage before breaking ground.',
    capabilities: [
      '3D Architectural Visualization & BIM Modeling',
      'Topographic & Geodetic Boundary Surveys',
      'Structural Integrity & Stress Analysis',
      'Bill of Quantities (BOQ) & Cost Engineering',
      'EIA & Environmental Regulatory Approvals',
    ],
    icon: 'Compass',
    image: '/assets/divisions/div-02-architecture.jpg',
    link: '/services#architecture-surveying-consultancy'
  },
  {
    id: 'div-3',
    number: 3,
    slug: 'skilled-manpower-specialist-trades',
    title: 'Skilled Manpower & Specialist Trades',
    subtitle: 'Certified Engineers, Coded Welders & Technical Crafts',
    shortDescription:
      'Deployment of certified structural, mechanical, and electrical engineers, 6G coded welders, scaffolding experts, and QA/QC inspectors.',
    fullDescription:
      'Human capital is the cornerstone of structural reliability. TOPEK deploys thoroughly vetted, certified technical personnel for complex project execution. From ASME/API certified pipe welders to COREN registered structural engineers, we guarantee technical excellence on every site.',
    capabilities: [
      'COREN Registered Civil & Structural Engineers',
      'ASME Section IX & API 1104 6G Coded Welders',
      'NDT Level II Radiography & Ultrasonic Technicians',
      'CISRS Certified Scaffolding Erection Teams',
      'Dedicated Site HSE Officers & Quality Controllers',
    ],
    icon: 'Users',
    image: '/assets/divisions/div-03-manpower.jpg',
    link: '/services#skilled-manpower-specialist-trades'
  },
  {
    id: 'div-4',
    number: 4,
    slug: 'real-estate-property-development',
    title: 'Real Estate & Property Development',
    subtitle: 'Master-Planned Communities & Commercial Assets',
    shortDescription:
      'Strategic real estate development, contemporary residential estates, commercial office hubs, and turnkey facility lifecycle management.',
    fullDescription:
      'We design and construct prime residential gated communities, modern corporate office complexes, and high-yield commercial properties. Our development philosophy integrates sustainable green architecture, premium infrastructure, and maximum ROI for investors.',
    capabilities: [
      'Master-Planned Residential Communities',
      'Grade-A Commercial Office Complexes',
      'Built-to-Suit Industrial Facilities',
      'Turnkey Property Facility Management',
      'Land Banking & Title Regularization',
    ],
    icon: 'HouseLine',
    image: '/assets/divisions/div-04-real-estate.jpg',
    link: '/services#real-estate-property-development'
  },
  {
    id: 'div-5',
    number: 5,
    slug: 'furniture-interiors-exterior-decor',
    title: 'Furniture, Interiors & Exterior Décor',
    subtitle: 'Bespoke Joinery, Acoustic Partitions & Modern Finishes',
    shortDescription:
      'Custom luxury cabinetry, executive office fit-outs, acoustic wall treatments, premium landscaping, and modern architectural façades.',
    fullDescription:
      'From boardroom luxury outfitting to industrial-grade acoustic dampening, our interior and exterior décor division transforms blank structural shells into aesthetically striking, ergonomic workspaces and premium residences.',
    capabilities: [
      'Executive Office & Boardroom Outfitting',
      'Bespoke Solid Hardwood Joinery & Cabinetry',
      'Acoustic Wall Paneling & Suspended Ceilings',
      'Architectural Cladding & Curtain Wall Façades',
      'Hardscape Paving & Modern Exterior Landscaping',
    ],
    icon: 'Armchair',
    image: '/assets/divisions/div-05-furniture-interiors.jpg',
    link: '/services#furniture-interiors-exterior-decor'
  },
  {
    id: 'div-6',
    number: 6,
    slug: 'general-procurement-supplies',
    title: 'General Procurement & Supplies',
    subtitle: 'OEM Line Pipes, Structural Steel & Heavy Materials',
    shortDescription:
      'Direct-from-manufacturer supply chains for ASTM high-tensile steel, high-pressure piping, industrial fittings, and heavy building commodities.',
    fullDescription:
      'TOPEK maintains direct relationships with ISO-certified global original equipment manufacturers (OEMs). We supply project-critical materials with full mill test certificates (MTC), ensuring uninterrupted material supply schedules and complete traceability.',
    capabilities: [
      'Structural Steel Beams, Rebars & Pre-stressing Wire',
      'API 5L Line Pipes & High-Pressure Fittings',
      'Industrial Ball Valves, Actuators & Metering Skids',
      'Heavy Geotextiles & Geosynthetic Liners',
      'Customized Industrial Fasteners & Flange Insulation',
    ],
    icon: 'Package',
    image: '/assets/divisions/div-06-procurement.jpg',
    link: '/services#general-procurement-supplies'
  },
  {
    id: 'div-7',
    number: 7,
    slug: 'agriculture-agro-allied',
    title: 'Agriculture & Agro-Allied Infrastructure',
    subtitle: 'Commercial Farm Civil Works & Agro Processing',
    shortDescription:
      'Civil construction for large-scale agricultural processing plants, grain silos, drip irrigation canals, and farm access networks.',
    fullDescription:
      'Supporting Africa’s agricultural industrialization, we build modern agro-processing facilities, mechanized grain silos, refrigerated storage warehouses, and large-scale water management canals that withstand extreme weather and heavy seasonal throughput.',
    capabilities: [
      'Industrial Grain Silo Foundation & Erection',
      'Cold Chain Storage Warehouses & Sheds',
      'Commercial Drip & Pivot Irrigation Systems',
      'Farmland Access Roads, Bridges & Culverts',
      'Agro-Processing Heavy Mechanical Foundations',
    ],
    icon: 'Plant',
    image: '/assets/divisions/div-07-agriculture.jpg',
    link: '/services#agriculture-agro-allied'
  },
  {
    id: 'div-8',
    number: 8,
    slug: 'heavy-haulage-logistics',
    title: 'Heavy Haulage & Logistics',
    subtitle: 'Overland Abnormal Loads & Plant Machinery Mobilization',
    shortDescription:
      'Specialized lowbed transport, mobile crane rigging, oversized cargo haulage, and site-to-site equipment mobilization across Nigeria.',
    fullDescription:
      'Our dedicated heavy transport fleet handles abnormal, oversized, and ultra-heavy equipment relocations across nationwide industrial corridors. With comprehensive route escorts, certified rigging crews, and lowbed multi-axle trailers, cargo arrives safely and on schedule.',
    capabilities: [
      'Multi-Axle Heavy Lowbed Semi-Trailers',
      'Mobile Crane Tandem Rigging & Loading',
      'Interstate Heavy Machinery Transport Escorts',
      'Bulk Aggregates & Cement Tanker Logistics',
      'Real-Time GPS Fleet Tracking & Route Auditing',
    ],
    icon: 'Truck',
    image: '/assets/divisions/div-08-heavy-haulage.jpg',
    link: '/services#heavy-haulage-logistics'
  },
];

export const DELIVERY_STAGES: DeliveryStage[] = [
  {
    step: '01',
    title: 'Consultation & Strategic Briefing',
    tagline: 'Discovery, Geotechnical Audits & Scope Alignment',
    description:
      'We engage directly with client executives, structural architects, and site stakeholders to evaluate project objectives, perform soil geotechnics, and establish baseline constraints.',
    deliverables: ['Site Topographic Feasibility Study', 'Geotechnical Soil Bearing Capacity Report', 'Preliminary Risk & HSE Assessment Matrix'],
    icon: 'ChatCircleDots',
  },
  {
    step: '02',
    title: 'Engineering Design & Planning',
    tagline: '3D CAD/BIM Modeling & High-Tolerance Calculations',
    description:
      'Our design engineers produce full structural shop drawings, mechanical layouts, bar-bending schedules (BBS), and 3D virtual walkthroughs compliant with Eurocode and BS 8110.',
    deliverables: ['Detailed 3D BIM Architectural & Structural Blueprints', 'Comprehensive Bill of Quantities (BOQ)', 'Value Engineering Optimization Options'],
    icon: 'Blueprint',
  },
  {
    step: '03',
    title: 'Tendering & Contract Structuring',
    tagline: 'Transparent Pricing & Milestone-Driven Agreements',
    description:
      'We finalize transparent contract terms, clear milestone-based financial schedules, and SLA commitments backed by bank performance guarantees and insurance bonds.',
    deliverables: ['Milestone Schedule of Values', 'Procurement Strategy & Lead-Time Matrix', 'Formal Fixed-Price / Turnkey Contract'],
    icon: 'FileText',
  },
  {
    step: '04',
    title: 'Heavy Mobilization & Procurement',
    tagline: 'Machinery Staging, OEM Supplies & HSE Encampment',
    description:
      'Within days of contract sign-off, our heavy haulage division stages excavators, batching plants, and cranes on-site while procurement secures certified ASTM steel and OEM pipes.',
    deliverables: ['Heavy Plant & Equipment Mobilization Notice', 'Certified Mill Test Reports (MTC)', 'Full Site HSE Inductions & Safety Barriers'],
    icon: 'Truck',
  },
  {
    step: '05',
    title: 'Precision Construction & Execution',
    tagline: 'Turnkey Civil Erection, Daily Audits & Milestones',
    description:
      'Execution takes place under the direct supervision of COREN certified site directors. Weekly drone progress flights and client milestone inspections keep stakeholders completely informed.',
    deliverables: ['Weekly Milestone Photo & Drone Progress Reports', 'Concrete Cube Compressive Break Test Logs', 'NDT Radiographic & Ultrasonic Inspection Sheets'],
    icon: 'Hammer',
  },
  {
    step: '06',
    title: 'Commissioning, Handover & After-Care',
    tagline: 'As-Built Documentation, Warranty & Lifetime Integrity',
    description:
      'We perform joint client walk-throughs, pressure and structural load testing, deliver signed As-Built blueprints, and initiate warranty maintenance programs.',
    deliverables: ['Final As-Built Architectural & Engineering Blueprints', 'Operating & Maintenance (O&M) Handover Manuals', 'Comprehensive Defect Liability Warranty Certificate'],
    icon: 'CheckCircle',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'p-ardagh-warehouse',
    title: 'Ardagh Nigeria Warehouse & Generator Upgrade',
    category: 'industrial-commercial',
    categoryLabel: 'Industrial Infrastructure',
    status: 'Ongoing',
    client: 'Ardagh Glass Packaging Nigeria Ltd.',
    location: 'Aba, Abia State',
    year: '2026 - Till date',
    scope: 'Turnkey civil foundation expansion, structural steel warehousing, and heavy diesel generator foundation pads with reinforced acoustic baffles.',
    featured: true,
    division: 'Construction & Civil Engineering',
    image: '/assets/projects/ardagh-warehouse-gallery.jpg',
    galleryImages: [
      '/assets/projects/ardagh-warehouse-gallery.jpg',
      '/assets/projects/gallery/01-ardagh/01.jpg',
      '/assets/projects/gallery/01-ardagh/02.jpg',
      '/assets/projects/gallery/01-ardagh/03.jpg',
      '/assets/projects/gallery/01-ardagh/04.jpg',
      '/assets/projects/gallery/01-ardagh/05.jpg',
      '/assets/projects/gallery/01-ardagh/06.jpg',
      '/assets/projects/gallery/01-ardagh/07.jpg',
      '/assets/projects/gallery/01-ardagh/08.jpg',
      '/assets/projects/gallery/01-ardagh/09.jpg',
      '/assets/projects/gallery/01-ardagh/10.jpg',
      '/assets/projects/gallery/01-ardagh/11.jpg',
      '/assets/projects/gallery/01-ardagh/12.jpg',
      '/assets/projects/gallery/01-ardagh/13.jpg',
      '/assets/projects/gallery/01-ardagh/14.jpg',
      '/assets/projects/gallery/01-ardagh/15.jpg',
      '/assets/projects/gallery/01-ardagh/16.jpg',
      '/assets/projects/gallery/01-ardagh/17.jpg',
      '/assets/projects/gallery/01-ardagh/18.jpg',
      '/assets/projects/gallery/01-ardagh/19.jpg',
    ],
  },
  {
    id: 'p-mangal-gas-pipeline',
    title: 'EPC of Civil/Structural for PRMS Station for Gas Supply Pipeline to Mangal Cement Plant',
    category: 'gas-energy',
    categoryLabel: 'Gas & Energy Civil',
    status: 'Ongoing',
    client: 'NNPC/NGML & Mangal Industries Ltd.',
    location: 'Mopa, Kogi State',
    year: '2026 - Till Date',
    scope: 'Engineering, procurement, and heavy civil construction for the PRMS station, cross-country natural gas pipeline river crossings, thrust blocks, valve pits, and foundations.',
    featured: true,
    division: 'Construction & Civil Engineering',
    image: '/assets/projects/gallery/02-mangal-gas-pipeline/02.jpg',
    galleryImages: [
      '/assets/projects/gallery/02-mangal-gas-pipeline/02.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/01.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/03.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/04.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/05.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/06.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/07.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/08.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/09.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/10.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/11.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/12.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/13.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/14.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/15.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/16.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/17.jpg',
      '/assets/projects/gallery/02-mangal-gas-pipeline/18.jpg',
    ],
  },
  {
    id: 'p-lindner-school',
    title: 'Construction of Lindner Nursery, Primary School and College',
    category: 'civil-infrastructure',
    categoryLabel: 'Institutional Civil',
    status: 'Ongoing',
    client: 'Lindner Education Foundation',
    location: 'Simawa, Ogun State',
    year: '2025 - Till date',
    scope: 'Multi-storey educational institution construction featuring modern classrooms, administrative blocks, multi-sport courts, drainage, and perimeter civil security structures.',
    featured: true,
    division: 'Real Estate & Property Development',
    image: '/assets/projects/gallery/03-lindner-school/10.jpg',
    galleryImages: [
      '/assets/projects/gallery/03-lindner-school/10.jpg',
      '/assets/projects/gallery/03-lindner-school/01.jpg',
      '/assets/projects/gallery/03-lindner-school/02.jpg',
      '/assets/projects/gallery/03-lindner-school/03.jpg',
      '/assets/projects/gallery/03-lindner-school/04.jpg',
      '/assets/projects/gallery/03-lindner-school/05.jpg',
      '/assets/projects/gallery/03-lindner-school/06.jpg',
      '/assets/projects/gallery/03-lindner-school/07.jpg',
      '/assets/projects/gallery/03-lindner-school/08.jpg',
      '/assets/projects/gallery/03-lindner-school/09.jpg',
      '/assets/projects/gallery/03-lindner-school/11.jpg',
      '/assets/projects/gallery/03-lindner-school/12.jpg',
      '/assets/projects/gallery/03-lindner-school/13.jpg',
      '/assets/projects/gallery/03-lindner-school/14.jpg',
      '/assets/projects/gallery/03-lindner-school/15.jpg',
    ],
  },
  {
    id: 'p-global-earth-warehouse',
    title: 'Global Earth Solve Limited',
    category: 'industrial-commercial',
    categoryLabel: 'Commercial Development',
    status: 'Ongoing',
    client: 'Global Earth Solve Limited',
    location: 'Ayetoro, Ogun State',
    year: '2025 - Till date',
    scope: 'Turnkey multi-bay distribution warehouse, 3-floor administrative office block, truck maneuvering concrete apron, and surrounding stormwater drainage.',
    featured: true,
    division: 'Construction & Civil Engineering',
    image: '/assets/projects/gallery/04-global-earth/02.jpg',
    galleryImages: [
      '/assets/projects/gallery/04-global-earth/02.jpg',
      '/assets/projects/gallery/04-global-earth/01.jpg',
      '/assets/projects/gallery/04-global-earth/03.jpg',
      '/assets/projects/gallery/04-global-earth/04.jpg',
      '/assets/projects/gallery/04-global-earth/05.jpg',
      '/assets/projects/gallery/04-global-earth/06.jpg',
      '/assets/projects/gallery/04-global-earth/07.jpg',
      '/assets/projects/gallery/04-global-earth/08.jpg',
      '/assets/projects/gallery/04-global-earth/09.jpg',
      '/assets/projects/gallery/04-global-earth/10.jpg',
    ],
  },
  {
    id: 'p-mangal-water-supply',
    title: 'Water Supply Civil Infrastructure to Mangal Cement Factory',
    category: 'civil-infrastructure',
    categoryLabel: 'Utility & Water Civil',
    status: 'Completed',
    client: 'Mangal Industries Ltd.',
    location: 'Ayetoro, Kogi State',
    year: '2024 - 2025',
    scope: 'Turnkey raw water intake civil station, booster pump structural housings, and over 12km high-density pipeline trenching and concrete encasement.',
    featured: true,
    division: 'Construction & Civil Engineering',
    image: '/assets/projects/gallery/05-mangal-water-supply/09.jpg',
    galleryImages: [
      '/assets/projects/gallery/05-mangal-water-supply/09.jpg',
      '/assets/projects/gallery/05-mangal-water-supply/01.jpg',
      '/assets/projects/gallery/05-mangal-water-supply/02.jpg',
      '/assets/projects/gallery/05-mangal-water-supply/03.jpg',
      '/assets/projects/gallery/05-mangal-water-supply/04.jpg',
      '/assets/projects/gallery/05-mangal-water-supply/05.jpg',
      '/assets/projects/gallery/05-mangal-water-supply/06.jpg',
      '/assets/projects/gallery/05-mangal-water-supply/07.jpg',
      '/assets/projects/gallery/05-mangal-water-supply/08.jpg',
    ],
  },
  {
    id: 'p-valve-pit-sapade',
    title: 'Valve Pit Construction, 18" x 10km Pipeline, Sapade to Orile Oko, NIPCO',
    category: 'gas-energy',
    categoryLabel: 'Pipeline Infrastructure',
    status: 'Completed',
    client: 'NIPCO Gas Ltd.',
    location: 'Sapade to Orile Oko Corridor, Ogun State',
    year: '2026',
    scope: 'Deep excavation, high-grade waterproof concrete valve chambers, heavy cover slab casting, and cathodic protection station enclosures along the interstate corridor.',
    featured: false,
    division: 'Construction & Civil Engineering',
    image: '/assets/projects/gallery/06-nipco-sapade/01.jpg',
    galleryImages: [
      '/assets/projects/gallery/06-nipco-sapade/01.jpg',
      '/assets/projects/gallery/06-nipco-sapade/02.jpg',
      '/assets/projects/gallery/06-nipco-sapade/03.jpg',
      '/assets/projects/gallery/06-nipco-sapade/04.jpg',
      '/assets/projects/gallery/06-nipco-sapade/05.jpg',
      '/assets/projects/gallery/06-nipco-sapade/06.jpg',
      '/assets/projects/gallery/06-nipco-sapade/07.jpg',
      '/assets/projects/gallery/06-nipco-sapade/08.jpg',
    ],
  },
  {
    id: 'p-valve-pit-lekki',
    title: 'Valve Pit Construction, 12" x 8km Pipeline Lekki-Epe Expressway',
    category: 'gas-energy',
    categoryLabel: 'Pipeline Infrastructure',
    status: 'Completed',
    client: 'NIPCO Gas Ltd.',
    location: 'Lekki - Epe Expressway, Lagos State',
    year: '2026',
    scope: 'Civil construction of reinforced concrete sectional valve chambers in coastal sandy terrain with sheet-piling shoring and dewatering.',
    featured: false,
    division: 'Construction & Civil Engineering',
    image: '/assets/projects/gallery/07-nipco-lekki/03.jpg',
    galleryImages: [
      '/assets/projects/gallery/07-nipco-lekki/03.jpg',
      '/assets/projects/gallery/07-nipco-lekki/01.jpg',
      '/assets/projects/gallery/07-nipco-lekki/02.jpg',
      '/assets/projects/gallery/07-nipco-lekki/04.jpg',
      '/assets/projects/gallery/07-nipco-lekki/05.jpg',
      '/assets/projects/gallery/07-nipco-lekki/06.jpg',
    ],
  },
  {
    id: 'p-fabrication-yard',
    title: 'Construction of Heavy Fabrication Yard Workshop, TOPEK Engineering',
    category: 'industrial-commercial',
    categoryLabel: 'Heavy Industrial',
    status: 'Ongoing',
    client: 'TOPEK Engineering',
    location: 'Simawa, Ogun State',
    year: 'February 2024 - To date',
    scope: 'Heavy structural steel workshop framework, overhead gantry crane runway beams (20-ton capacity), precision leveled industrial flooring, and administrative annex.',
    featured: true,
    division: 'Construction & Civil Engineering',
    image: '/assets/projects/gallery/08-topek-engineering/01.jpg',
    galleryImages: [
      '/assets/projects/gallery/08-topek-engineering/01.jpg',
      '/assets/projects/gallery/08-topek-engineering/02.jpg',
      '/assets/projects/gallery/08-topek-engineering/03.jpg',
      '/assets/projects/gallery/08-topek-engineering/04.jpg',
      '/assets/projects/gallery/08-topek-engineering/05.jpg',
      '/assets/projects/gallery/08-topek-engineering/06.jpg',
    ],
  },
  {
    id: 'p-bua-prms-phase2',
    title: 'EPCIC of Civil Works for 60 MMSCFD PRMS BUA Cement Phase 2',
    category: 'industrial-commercial',
    categoryLabel: 'Energy & Heavy Industry',
    status: 'Completed',
    client: 'BUA Cement Plc',
    location: 'Kalambaina Industrial Area, Sokoto State',
    year: 'June 2023 - September 2024',
    scope: 'Complete civil foundations for high-pressure gas pressure regulating and metering station (PRMS), pipe support sleepers, control room building, and blast-resistant perimeter wall.',
    featured: true,
    division: 'Construction & Civil Engineering',
    image: '/assets/projects/gallery/09-bua-cement/01.jpg',
    galleryImages: [
      '/assets/projects/gallery/09-bua-cement/01.jpg',
      '/assets/projects/gallery/09-bua-cement/02.jpg',
      '/assets/projects/gallery/09-bua-cement/03.jpg',
      '/assets/projects/gallery/09-bua-cement/04.jpg',
      '/assets/projects/gallery/09-bua-cement/05.jpg',
      '/assets/projects/gallery/09-bua-cement/06.jpg',
      '/assets/projects/gallery/09-bua-cement/07.jpg',
      '/assets/projects/gallery/09-bua-cement/08.jpg',
      '/assets/projects/gallery/09-bua-cement/09.jpg',
      '/assets/projects/gallery/09-bua-cement/10.jpg',
      '/assets/projects/gallery/09-bua-cement/11.jpg',
      '/assets/projects/gallery/09-bua-cement/12.jpg',
      '/assets/projects/gallery/09-bua-cement/13.jpg',
    ],
  },
  {
    id: 'p-rano-lobp',
    title: 'EPCIC of Civil/Structures for A.A. Rano Ltd. LOBP Plant, A.A Rano',
    category: 'industrial-commercial',
    categoryLabel: 'Process Plant Infrastructure',
    status: 'Completed',
    client: 'A.A. Rano Nigeria Ltd.',
    location: 'Naibawa, Kano State',
    year: 'June 2023 - May 2024',
    scope: 'Lube Oil Blending Plant (LOBP) heavy civil engineering, processing vessel foundation pads, pump houses, secondary containment bund walls, and loading gantry slabs.',
    featured: false,
    division: 'Construction & Civil Engineering',
    image: '/assets/projects/rano-lobp-plant.jpg',
    galleryImages: [
      '/assets/projects/rano-lobp-plant.jpg',
      '/assets/projects/gallery/10-aa-rano-lobp/01.jpg',
      '/assets/projects/gallery/10-aa-rano-lobp/02.jpg',
      '/assets/projects/gallery/10-aa-rano-lobp/03.jpg',
      '/assets/projects/gallery/10-aa-rano-lobp/04.jpg',
      '/assets/projects/gallery/10-aa-rano-lobp/05.jpg',
      '/assets/projects/gallery/10-aa-rano-lobp/06.jpg',
      '/assets/projects/gallery/10-aa-rano-lobp/07.jpg',
      '/assets/projects/gallery/10-aa-rano-lobp/08.jpg',
      '/assets/projects/gallery/10-aa-rano-lobp/09.jpg',
      '/assets/projects/gallery/10-aa-rano-lobp/10.jpg',
      '/assets/projects/gallery/10-aa-rano-lobp/11.jpg',
      '/assets/projects/gallery/10-aa-rano-lobp/12.jpg',
    ],
  },
  {
    id: 'p-rano-storage-tanks',
    title: 'Civil & Structural Works of 22 Storage Tanks, A.A Rano Ltd',
    category: 'specialized',
    categoryLabel: 'Specialized Civil Engineering',
    status: 'Completed',
    client: 'A.A. Rano Nigeria Ltd.',
    location: 'Naibawa, Kano State',
    year: 'Sept 2022 - May 2023',
    scope: 'Geotechnical soil improvement, concrete ring-beam tank foundations for 22 petroleum product storage tanks, impervious asphaltic internal bund paving, and firewater ring main civil routing.',
    featured: true,
    division: 'Construction & Civil Engineering',
    image: '/assets/projects/rano-22-storage-tanks.jpg',
    galleryImages: [
      '/assets/projects/rano-22-storage-tanks.jpg',
      '/assets/projects/gallery/11-aa-rano-storage-tanks/01.jpg',
      '/assets/projects/gallery/11-aa-rano-storage-tanks/02.jpg',
      '/assets/projects/gallery/11-aa-rano-storage-tanks/03.jpg',
      '/assets/projects/gallery/11-aa-rano-storage-tanks/04.jpg',
      '/assets/projects/gallery/11-aa-rano-storage-tanks/05.jpg',
      '/assets/projects/gallery/11-aa-rano-storage-tanks/06.jpg',
      '/assets/projects/gallery/11-aa-rano-storage-tanks/07.jpg',
      '/assets/projects/gallery/11-aa-rano-storage-tanks/08.jpg',
      '/assets/projects/gallery/11-aa-rano-storage-tanks/09.jpg',
      '/assets/projects/gallery/11-aa-rano-storage-tanks/10.jpg',
      '/assets/projects/gallery/11-aa-rano-storage-tanks/11.jpg',
      '/assets/projects/gallery/11-aa-rano-storage-tanks/12.jpg',
      '/assets/projects/gallery/11-aa-rano-storage-tanks/13.jpg',
      '/assets/projects/gallery/11-aa-rano-storage-tanks/14.jpg',
    ],
  },
  {
    id: 'p-residential-building',
    title: 'Modern Residential Building & Bespoke Interior Fit-Out',
    category: 'industrial-commercial',
    categoryLabel: 'Residential & Interiors',
    status: 'Completed',
    client: 'Private Residential Client',
    location: 'Lagos State',
    year: '2025',
    scope: 'Turnkey residential building finishing and bespoke interior architecture featuring custom modular kitchen cabinetry, recessed LED ceiling systems, premium floor tiling, and contemporary fixtures.',
    featured: true,
    division: 'Furniture, Interiors & Exterior Décor',
    image: '/assets/projects/gallery/12-residential-building/01.jpg',
    galleryImages: [
      '/assets/projects/gallery/12-residential-building/01.jpg',
      '/assets/projects/gallery/12-residential-building/02.jpg',
      '/assets/projects/gallery/12-residential-building/03.jpg',
      '/assets/projects/gallery/12-residential-building/04.jpg',
      '/assets/projects/gallery/12-residential-building/05.jpg',
      '/assets/projects/gallery/12-residential-building/06.jpg',
      '/assets/projects/gallery/12-residential-building/07.jpg',
    ],
  },
  {
    id: 'p-office-complex',
    title: 'Corporate Office Complex & Executive Interior Fit-Out',
    category: 'industrial-commercial',
    categoryLabel: 'Commercial Development',
    status: 'Completed',
    client: 'TOPEK Construction & Corporate Client',
    location: 'Ikeja, Lagos State',
    year: '2025',
    scope: 'Complete commercial office complex outfitting including executive boardroom, modular glass-partitioned workstations, reception desk, lounge suites, polished marble flooring, and MEP systems.',
    featured: true,
    division: 'Furniture, Interiors & Exterior Décor',
    image: '/assets/projects/gallery/13-office-complex/01.jpg',
    galleryImages: [
      '/assets/projects/gallery/13-office-complex/01.jpg',
      '/assets/projects/gallery/13-office-complex/02.jpg',
      '/assets/projects/gallery/13-office-complex/03.jpg',
      '/assets/projects/gallery/13-office-complex/04.jpg',
      '/assets/projects/gallery/13-office-complex/05.jpg',
      '/assets/projects/gallery/13-office-complex/06.jpg',
      '/assets/projects/gallery/13-office-complex/07.jpg',
      '/assets/projects/gallery/13-office-complex/08.jpg',
      '/assets/projects/gallery/13-office-complex/09.jpg',
      '/assets/projects/gallery/13-office-complex/10.jpg',
    ],
  },
];

export const CLIENTS = [
  { name: 'NNPC / NGML', logoText: 'NNPC / NGML', industry: 'National Petroleum & Gas Infrastructure' },
  { name: 'BUA Cement Plc', logoText: 'BUA CEMENT', industry: 'Heavy Industry & Cement Manufacturing' },
  { name: 'Mangal Industries Ltd.', logoText: 'MANGAL INDUSTRIES', industry: 'Heavy Industrial & Building Materials' },
  { name: 'NIPCO Gas Ltd.', logoText: 'NIPCO GAS', industry: 'Downstream Gas Distribution & Networks' },
  { name: 'A.A. Rano Nigeria Ltd.', logoText: 'A.A. RANO', industry: 'Oil, Gas & Lube Oil Blending' },
  { name: 'Ardagh Glass Packaging', logoText: 'ARDAGH GROUP', industry: 'Global Multinational Manufacturing' },
  { name: 'Global Earth Solve Limited', logoText: 'GLOBAL EARTH', industry: 'Industrial Warehousing & Supply Chain' },
  { name: 'Lindner Education Foundation', logoText: 'LINDNER GROUP', industry: 'Institutional Education & Civil Assets' },
];

export const EQUIPMENT_LIST: EquipmentItem[] = [
  {
    id: 'eq-1',
    name: 'CAT 320D & 330D Hydraulic Excavators',
    category: 'Earthmoving',
    quantity: '6 Units',
    specifications: 'Crawler excavators with 1.4m³ - 2.0m³ heavy rock buckets and hydraulic breakers for deep pipeline trenching.',
    status: 'Operational'
  },
  {
    id: 'eq-2',
    name: 'CAT D6R & Komatsu D85 Heavy Bulldozers',
    category: 'Earthmoving',
    quantity: '4 Units',
    specifications: 'Heavy semi-U tilt blades with multi-shank rippers for site clearing and rock leveling.',
    status: 'Operational'
  },
  {
    id: 'eq-3',
    name: 'Caterpillar 140K Motor Graders',
    category: 'Earthmoving',
    quantity: '3 Units',
    specifications: '14ft moldboard with precision laser slope control for roadbed subgrade compaction.',
    status: 'Operational'
  },
  {
    id: 'eq-4',
    name: 'Tadano & Sany All-Terrain Hydraulic Cranes (30T - 100T)',
    category: 'Lifting & Cranes',
    quantity: '5 Units',
    specifications: 'Telescopic booms up to 58m, continuous load moment indicator, 360-degree lift rating.',
    status: 'Operational'
  },
  {
    id: 'eq-5',
    name: 'Zoomlion 50m Jib Tower Cranes',
    category: 'Lifting & Cranes',
    quantity: '2 Units',
    specifications: 'Max hoisting capacity 8 Tons, tip load 1.3 Tons at 50m, anti-collision radar systems.',
    status: 'Mobilized'
  },
  {
    id: 'eq-6',
    name: 'Heavy Ready-Mix Concrete Truck Mixers (10m³)',
    category: 'Concrete & Paving',
    quantity: '12 Units',
    specifications: 'Mercedes Actros / Sinotruk 8x4 chassis with high-wear resistant drum and continuous slump agitation.',
    status: 'Operational'
  },
  {
    id: 'eq-7',
    name: 'Mobile Planetary Concrete Batching Plants (60m³/h)',
    category: 'Concrete & Paving',
    quantity: '2 Units',
    specifications: 'Automated aggregate weighing hoppers, dual 100-ton cement silos, computerized slump control.',
    status: 'Operational'
  },
  {
    id: 'eq-8',
    name: 'Heavy Dump Trucks (30T Howo/Sinotruk 6x4 & 8x4)',
    category: 'Haulage & Logistics',
    quantity: '18 Units',
    specifications: 'Hardox reinforced tipper bodies for mass earthmoving, ballast, and granite haulage.',
    status: 'Operational'
  },
  {
    id: 'eq-9',
    name: 'Multi-Axle Lowbed Semi-Trailers & Heavy Prime Movers',
    category: 'Haulage & Logistics',
    quantity: '8 Units',
    specifications: 'Up to 100-ton carrying capacity with hydraulic ramps for heavy construction equipment mobilization.',
    status: 'Operational'
  },
  {
    id: 'eq-10',
    name: 'Dynapac Asphalt Pavers & Pneumatic Tired Rollers',
    category: 'Concrete & Paving',
    quantity: '4 Units',
    specifications: 'High-compaction screeds with automatic grade and slope sensors for highway pavement.',
    status: 'Operational'
  },
  {
    id: 'eq-11',
    name: 'Leica TS07 Total Stations & RTK GNSS GPS Sets',
    category: 'Survey & Testing',
    quantity: '8 Sets',
    specifications: 'Sub-millimeter EDM accuracy, real-time geodetic kinematic mapping, and digital leveling.',
    status: 'Operational'
  },
  {
    id: 'eq-12',
    name: 'Industrial Soundproof Diesel Generators (100kVA - 1000kVA)',
    category: 'Power & Welding',
    quantity: '16 Units',
    specifications: 'Cummins & Perkins turbo-charged prime power generators with automatic transfer switches.',
    status: 'Operational'
  },
  {
    id: 'eq-13',
    name: 'High-Pressure Hydrostatic Test Pumps (up to 15,000 PSI)',
    category: 'Survey & Testing',
    quantity: '6 Sets',
    specifications: 'Pneumatic reciprocating test rigs with dual calibrated digital chart pressure recorders.',
    status: 'Operational'
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Council for the Regulation of Engineering in Nigeria (COREN)',
    category: 'Engineering Practice Registration',
    number: 'COREN Corporate Engineering Practice EF.2819',
    description: 'Full corporate practice permit ensuring all structural blueprints, geotechnical audits, and civil works are supervised by registered Nigerian master engineers.'
  },
  {
    title: 'Nigerian Upstream Petroleum Regulatory Commission (NUPRC / DPR)',
    category: 'Federal Regulatory License',
    number: 'NUPRC/OGISP/MAJOR/2024',
    description: 'Category Major permit for heavy civil/structural works, pipeline construction, deep foundation piling, and industrial plant installation.'
  },
  {
    title: 'Nigerian Petroleum Exchange (NipeX) Joint Qualification System',
    category: 'Oil & Gas Operator Prequalification',
    number: 'NipeX-JQS Registered Vendor #10892',
    description: 'Pre-qualified vendor status for upstream, midstream, and downstream major operator EPCIC civil tenders across Nigeria.'
  },
  {
    title: 'Nigerian Content Development and Monitoring Board (NCDMB)',
    category: 'Local Content Compliance',
    number: 'NOGIC JQS Registered & Fully Compliant',
    description: '100% indigenous ownership and workforce compliance under the Nigerian Oil and Gas Industry Content Development Act.'
  }
];

export const NEWS_ARTICLES: NewsItem[] = [
  {
    id: 'news-1',
    title: 'TOPEK Construction Advances PRMS Station & Gas Supply Civil Works for Mangal Cement Plant',
    date: 'February 2026',
    category: 'Project Milestone',
    excerpt: 'Civil and structural execution for the PRMS station and natural gas pipeline supplying Mangal Cement Plant in Mopa, Kogi State achieves major milestone, including reinforced river crossings, control buildings, and valve chambers.',
    image: '/assets/projects/mangal-prms-station.jpg',
    author: 'Project Engineering Team'
  },
  {
    id: 'news-2',
    title: 'TOPEK Expands Heavy Haulage & Construction Fleet with Additional Multi-Axle Transporters',
    date: 'January 2026',
    category: 'Fleet & Operations',
    excerpt: 'To support concurrent multi-state industrial projects across Nigeria, TOPEK Construction has expanded its CAT, Sany, IVECO & Howo heavy fleet with additional multi-axle prime movers and lowbed trailers.',
    image: '/assets/divisions/div-08-heavy-haulage.jpg',
    author: 'Logistics Directorate'
  },
  {
    id: 'news-3',
    title: 'Delivering 60 MMSCFD PRMS Civil Works for BUA Cement Phase 2 with Zero LTI',
    date: 'November 2025',
    category: 'HSE Achievement',
    excerpt: 'Surpassing 750,000 safe man-hours without Lost Time Injury (LTI), TOPEK Construction delivered complete PRMS civil foundations, pipe sleepers, and control rooms for BUA Cement Phase 2 in Sokoto.',
    image: '/assets/projects/bua-prms-phase2.jpg',
    author: 'QHSE Directorate'
  },
  {
    id: 'news-4',
    title: 'Ardagh Glass Packaging Heavy Warehouse & Steel Portal Frame Upgrade Underway in Aba, Abia State',
    date: 'March 2026',
    category: 'Project Milestone',
    excerpt: 'Our structural steel and civil teams are progressing rapidly on Ardagh Nigeria warehouse expansion, precision heavy generator foundation pads, and reinforced industrial flooring in Aba, Abia State.',
    image: '/assets/projects/ardagh-warehouse-gallery.jpg',
    author: 'Civil & Structural Directorate'
  }
];
