export type PageId = 'home' | 'services' | 'portfolio' | 'about' | 'quotation';

export type QuoteCategory =
  | 'swimming-pools'
  | 'construction-services'
  | 'tarmacking'
  | 'compound-design'
  | 'renovations'
  | 'water-harvesting'
  | 'irrigation-systems'
  | 'surveying'
  | 'logistical-services';

export interface ServiceItem {
  id: QuoteCategory;
  number: string;
  title: string;
  tagline: string;
  description: string;
  image?: string;
  imageAlt?: string;
  deliverables: string[];
  iconName:
    | 'waves'
    | 'building'
    | 'road'
    | 'layout'
    | 'hammer'
    | 'droplets'
    | 'sprout'
    | 'compass'
    | 'truck';
}

export type PortfolioCategory =
  | 'all'
  | 'pools'
  | 'waterfalls-fountains'
  | 'jacuzzis-concepts'
  | 'construction';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'all'>;
  categoryLabel: string;
  location: string;
  dimensions: string;
  finish: string;
  image: string;
  imageAlt: string;
  featuredSpan?: 'wide' | 'standard';
  description: string;
  highlights: string[];
  quoteCategory: QuoteCategory;
}

export interface ClientReview {
  id: string;
  author: string;
  meta: string;
  timeAgo: string;
  quote: string;
  projectType: string;
  ownerReply?: string;
}

export const COMPANY_INFO = {
  name: 'Modren Experts',
  fullName:
    'Modren Experts - Swimming Pools, Waterfalls, Fountains & Jacuzzi Creators East Africa',
  aboutParagraph:
    'Modren Experts leads in delivering premium construction services by fostering successful partnerships with our customers throughout the construction process. We pledge to establish lasting relationships with our clients by exceeding their expectations and earning their trust through exceptional performance by every member of our dedicated team, evident in the final products of our work.',
  mission:
    'To be the preeminent provider of superior construction services by consistently improving the quality of our product; to add value for clients through innovation, foresight, integrity, and aggressive performance; and to serve with character and purpose that brings honor to our clients and God above all.',
  vision: 'Affordable housing solutions for everyone',
  values: [
    {
      number: '01',
      title: 'Affordability',
      description:
        'Disciplined budgeting and transparent material management so lasting construction and housing solutions remain accessible.',
    },
    {
      number: '02',
      title: 'Quality',
      description:
        'Consistent structural engineering, certified materials, and meticulous finishing across every build phase.',
    },
    {
      number: '03',
      title: 'Authenticity',
      description:
        'Honest site reporting, accountable project partnerships, and work delivered exactly as promised.',
    },
  ],
  servicesHeadline: 'Our Premier Construction Services',
  servicesSubheadline:
    'Your trusted partner for all construction needs. From new builds to renovations, we deliver outstanding results.',
  phoneDisplay: '0771 841748',
  phoneHref: 'tel:+256771841748',
  whatsappNumber: '256771841748',
  city: 'Kampala, Uganda',
  region: 'Serving Uganda & East Africa',
  hours: 'Open 24 hours',
  rating: '4.9',
  reviewCount: 71,
  youtubeUrl: 'https://www.youtube.com/@gumaruhesimark256',
  founder: {
    name: 'Mark Guma Ruhesi',
    role: 'CEO & Founder',
    image: '/assets/aistudio/image_01c5428a.png',
    alt: 'Mark Guma Ruhesi, CEO and Founder of Modren Experts',
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'swimming-pools',
    number: '01',
    title: 'Swimming Pools, Waterfalls & Jacuzzis',
    tagline: 'We build your dream pool, tailored to your lifestyle.',
    description:
      'Custom reinforced-concrete swimming pools, natural stone waterfalls, courtyard fountains, and heated jacuzzis engineered for private residences, hotels, and institutions.',
    image: '/assets/aistudio/image_f1bf2e09.png',
    imageAlt: 'Finished turquoise glass mosaic swimming pool with full-width entry steps',
    deliverables: [
      '3D design concept before excavation begins',
      'Reinforced concrete shell & multi-coat waterproofing',
      'Waterfalls, laminar jets, courtyard fountains & jacuzzis',
      'Filtration plant room, underwater lighting & commissioning',
    ],
    iconName: 'waves',
  },
  {
    id: 'construction-services',
    number: '02',
    title: 'Professional Construction Services',
    tagline: 'We plan, design & build residential & commercial houses.',
    description:
      'End-to-end architectural planning, structural reinforcement, masonry, roofing, and finishing for single-family homes, multi-storey residences, and commercial buildings.',
    image: '/assets/aistudio/image_f4623d79.png',
    imageAlt: 'Modren Experts crew tying structural steel reinforcement columns on building site',
    deliverables: [
      'Architectural floor plans & structural engineering drawings',
      'Foundation excavation, steelwork & concrete superstructure',
      'Plumbing, electrical, plastering & interior finishing',
      'Strict on-site material accountability & supervision',
    ],
    iconName: 'building',
  },
  {
    id: 'tarmacking',
    number: '03',
    title: 'Tarmacking',
    tagline: 'Eco-friendly tarmacking for a greener future.',
    description:
      'Durable, low-emission asphalt and tarmac surfacing for driveways, residential estate roads, parking lots, and commercial access yards with proper stormwater drainage.',
    deliverables: [
      'Sub-grade compaction & crushed aggregate base course',
      'Eco-friendly bitumen priming & wearing course laying',
      'Kerbstone edging & stormwater runoff channeling',
      'Heavy-duty finish built for long-term traffic durability',
    ],
    iconName: 'road',
  },
  {
    id: 'compound-design',
    number: '04',
    title: 'Compound Design',
    tagline: 'Tailored leveling and paving to match your vision.',
    description:
      'Complete exterior groundworks transforming raw plots into cohesive outdoor living spaces through precision grading, interlocking stone pavers, walkways, and green lawns.',
    image: '/assets/aistudio/image_02806a90.png',
    imageAlt: 'Leveled and paved outdoor compound with lawns, perimeter walkways, and pools',
    deliverables: [
      'Laser-guided site leveling & soil stabilization',
      'Interlocking concrete pavers, cabros & natural stone aprons',
      'Driveway borders, garden pathways & perimeter drainage',
      'Integration with poolside decks, pergolas & lighting',
    ],
    iconName: 'layout',
  },
  {
    id: 'renovations',
    number: '05',
    title: 'Renovations and Remodeling',
    tagline: 'Revitalize your space with our comprehensive remodeling and renovation services.',
    description:
      'Modernize aging homes, commercial offices, and existing swimming pools with structural alterations, waterproofing repairs, fresh tiling, facade upgrades, and layout extensions.',
    image: '/assets/aistudio/image_393db0e3.png',
    imageAlt: 'Crew carrying out waterproof plastering and remodeling works outside a residence',
    deliverables: [
      'Structural assessment & space reconfiguration',
      'Concrete repair, damp proofing & leak remediation',
      'Modern tiling, roofing replacement & exterior cladding',
      'Pool retiling & filtration system modernization',
    ],
    iconName: 'hammer',
  },
  {
    id: 'water-harvesting',
    number: '06',
    title: 'Underground Water Harvesting',
    tagline: 'Harness the power of underground water resources.',
    description:
      'Subsurface reinforced rainwater storage cisterns and groundwater capture systems engineered to provide reliable, clean reserve water without occupying valuable compound space.',
    image: '/assets/aistudio/image_b43aafb7.png',
    imageAlt: 'Reinforced concrete underground water basin construction on site',
    deliverables: [
      'Sub-surface concrete tank excavation & structural walls',
      'High-grade interior food-safe / waterproof sealing',
      'First-flush rainwater filtration & sediment chambers',
      'Submersible pump & pressure-line integration to building',
    ],
    iconName: 'droplets',
  },
  {
    id: 'irrigation-systems',
    number: '07',
    title: 'Irrigation Systems',
    tagline: 'We install efficient irrigation systems to nurture your plants.',
    description:
      'Automated drip lines, pop-up lawn sprinklers, and zoned pressure piping designed to keep gardens, compounds, and landscaping lush year-round while conserving water.',
    deliverables: [
      'Zone-mapped pop-up lawn sprinklers & drip networks',
      'Automated timer controllers & moisture-smart scheduling',
      'Seamless connection to underground harvested water tanks',
      'Concealed trench piping preserving compound aesthetics',
    ],
    iconName: 'sprout',
  },
  {
    id: 'surveying',
    number: '08',
    title: 'Surveying',
    tagline: 'Precise boundary surveys to define property lines.',
    description:
      'Accurate land boundary verification, topographic contour mapping, and structural setting-out before construction so every foundation, fence, and road sits on exact coordinates.',
    deliverables: [
      'Exact plot boundary & corner beacon verification',
      'Topographic elevation & slope contour mapping',
      'Building & pool foundation setting-out on site',
      'Clear site reports prior to design & excavation',
    ],
    iconName: 'compass',
  },
  {
    id: 'logistical-services',
    number: '09',
    title: 'Logistical Services',
    tagline: 'Transportation services of materials for clients from factory to site.',
    description:
      'Reliable direct haulage and material delivery from factories, quarries, and hardware depots straight to your construction site—eliminating delays and transit losses.',
    deliverables: [
      'Factory-to-site transport of cement, steel, tiles & pavers',
      'Bulk aggregate, sand & hardcore stone tipper deliveries',
      'Scheduled just-in-time drops aligned to site milestones',
      'Transparent delivery notes & quantity verification on arrival',
    ],
    iconName: 'truck',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'kampala-hilltop-resort',
    title: 'Hilltop Dual-Pool & Compound Complex',
    category: 'pools',
    categoryLabel: 'Pools & Compound Design',
    location: 'Kampala, Uganda',
    dimensions: '22m × 10m + Freeform Leisure',
    finish: 'Ceramic Mosaic & Non-Slip Stone',
    image: '/assets/aistudio/image_02806a90.png',
    imageAlt: 'Dual commercial swimming pools with paved compound and sun loungers overlooking Kampala',
    featuredSpan: 'wide',
    description:
      'Full design-and-build hospitality installation featuring a competition-length lap pool, an adjoining contoured leisure basin, paved walkways, and leveled green lawns.',
    highlights: [
      'Dual independent commercial filtration plant rooms',
      'Continuous non-slip perimeter promenade paving',
      'Elevated structural retaining slab overlooking the valley',
    ],
    quoteCategory: 'swimming-pools',
  },
  {
    id: 'glass-pavilion-spa',
    title: 'Indoor Pavilion Pool & Spillover Spa',
    category: 'jacuzzis-concepts',
    categoryLabel: 'Pool & Jacuzzi',
    location: 'Kampala, Uganda',
    dimensions: '11m × 4.5m + 2.5m Spa',
    finish: 'Cobalt Glass Mosaic & Travertine',
    image: '/assets/aistudio/image_2f2471db.png',
    imageAlt: 'Glass-walled indoor swimming pool with spillover mosaic spa and waterfall column',
    featuredSpan: 'standard',
    description:
      'Architectural indoor-outdoor sanctuary uniting a sunken hydrotherapy spa, a mosaic feature column with sheet waterfall, and travertine stone coping.',
    highlights: [
      'Integrated heated jacuzzi basin with underwater lighting',
      'Custom stainless sheet waterfall spillway',
      'Acoustic-dampened pump room & ventilation',
    ],
    quoteCategory: 'swimming-pools',
  },
  {
    id: 'lake-victoria-terrace',
    title: 'Terrace Pool with Laminar Jets',
    category: 'pools',
    categoryLabel: 'Swimming Pool',
    location: 'East Africa',
    dimensions: '10m × 5m',
    finish: 'Deep Granite Coping & Blue Mosaic',
    image: '/assets/aistudio/image_ffcbb3dd.png',
    imageAlt: 'Elevated terrace swimming pool with glass balustrade and laminar deck jets',
    featuredSpan: 'standard',
    description:
      'Elevated terrace pool framed by toughened glass balustrades and dark granite coping, accented with synchronized laminar water jets arching across the surface.',
    highlights: [
      'Frameless toughened glass safety balustrade',
      '4-nozzle synchronized laminar deck jets',
      'Saltwater-ready stainless fittings',
    ],
    quoteCategory: 'swimming-pools',
  },
  {
    id: 'courtyard-tiered-fountain',
    title: 'Concentric Courtyard Jet Fountain & Apron',
    category: 'waterfalls-fountains',
    categoryLabel: 'Fountain & Compound Paving',
    location: 'Kampala, Uganda',
    dimensions: '5.5m Diameter',
    finish: 'Royal Blue & Sky Ceramic Tile',
    image: '/assets/aistudio/image_4fb4ad28.png',
    imageAlt: 'Circular two-tier tiled water fountain spraying vertical and perimeter arc jets',
    featuredSpan: 'wide',
    description:
      'Grand residential entrance centerpiece built with dual concentric tiled rings, central vertical geyser nozzles, brick-laid apron, and interlocking courtyard pavers.',
    highlights: [
      '28 precision-angled brass fountain nozzles',
      'Brick-laid circular apron & compound paving integration',
      'Concealed filtration to keep water clear',
    ],
    quoteCategory: 'compound-design',
  },
  {
    id: 'azure-mosaic-villa-pool',
    title: 'Glass-Mosaic Courtyard Lap Pool',
    category: 'pools',
    categoryLabel: 'Residential Pool',
    location: 'Kampala, Uganda',
    dimensions: '9m × 4m',
    finish: 'Ice-Blue Glass Mosaic',
    image: '/assets/aistudio/image_f1bf2e09.png',
    imageAlt: 'Clear glass mosaic residential pool with full-width entry stairs and underwater lights',
    featuredSpan: 'standard',
    description:
      'Crisp rectangular villa pool featuring full-width submerged entry steps, flush wall return jets, and wide-angle underwater LED fixtures.',
    highlights: [
      'Full-width stepped entry for safe family access',
      'High-gloss glass mosaic waterproofing finish',
      'Low-noise sand filtration circulation system',
    ],
    quoteCategory: 'swimming-pools',
  },
  {
    id: 'slate-cascade-concept',
    title: 'Stacked Slate Waterfall Feature Wall',
    category: 'waterfalls-fountains',
    categoryLabel: 'Waterfall Design',
    location: 'Kampala, Uganda',
    dimensions: '3.2m Feature Wall',
    finish: 'Stacked Natural Slate & Bamboo Screen',
    image: '/assets/aistudio/image_3bb8cc8d.png',
    imageAlt: '3D architectural concept of a stacked stone waterfall pouring into a private pool',
    featuredSpan: 'standard',
    description:
      'Pre-construction 3D visualization and hydraulic plan combining a textured natural stone cascade with integrated planter beds and warm architectural wall sconces.',
    highlights: [
      'Delivered as photorealistic 3D model before excavation',
      '60cm stainless blade spillway for uniform curtain flow',
      'Integrated planter drainage separating soil from pool water',
    ],
    quoteCategory: 'swimming-pools',
  },
  {
    id: 'timber-deck-jacuzzi-concept',
    title: 'Raised Deck Pool & Circular Jacuzzi Suite',
    category: 'jacuzzis-concepts',
    categoryLabel: '3D Design Concept',
    location: 'Kampala, Uganda',
    dimensions: '8m × 4m + 2.4m Jacuzzi',
    finish: 'Hardwood Deck & Stone Masonry',
    image: '/assets/aistudio/image_478fbb0d.png',
    imageAlt: '3D architectural concept of a raised pool, timber sun deck, circular jacuzzi, and pergola',
    featuredSpan: 'standard',
    description:
      'Complete backyard entertainment blueprint combining an above-grade masonry pool, elevated hardwood lounging deck, circular 8-seat jacuzzi, and covered poolside lounge.',
    highlights: [
      'Zero deep-trench excavation needed on sloped plots',
      'Integrated garden stepping-stone LED lighting',
      'Dual-zone plumbing for pool and heated jacuzzi',
    ],
    quoteCategory: 'swimming-pools',
  },
  {
    id: 'estate-training-pool',
    title: 'Six-Lane Estate & Academy Pool',
    category: 'pools',
    categoryLabel: 'Commercial Pool',
    location: 'East Africa',
    dimensions: '25m × 12m',
    finish: 'Lane-Marked Ceramic & Overflow Grating',
    image: '/assets/aistudio/image_74a3a09e.png',
    imageAlt: 'Large multi-lane outdoor swimming pool with tiled lane markings and perimeter overflow grating',
    featuredSpan: 'standard',
    description:
      'Semi-Olympic training and recreational pool built with permanent inlaid dark-blue lane stripes, continuous perimeter overflow grating, and deep-end diving depth.',
    highlights: [
      'Continuous deck-level overflow channel system',
      'Permanent mosaic lane markings for swim training',
      'Reinforced concrete walls engineered for high water volume',
    ],
    quoteCategory: 'swimming-pools',
  },
  {
    id: 'evening-lounge-pool',
    title: 'Evening Hospitality Pool & Paved Deck',
    category: 'pools',
    categoryLabel: 'Pool & Compound Paving',
    location: 'Kampala, Uganda',
    dimensions: '12m × 5.5m',
    finish: 'Slate Paving & Sky Mosaic',
    image: '/assets/aistudio/image_49c63a35.png',
    imageAlt: 'Illuminated swimming pool at night with stone-paved lounger deck',
    featuredSpan: 'standard',
    description:
      'Night-lit boutique hospitality pool deck featuring textured stone patio paving, perimeter guttering, and warm submerged LED lighting.',
    highlights: [
      'Multi-mode underwater evening lighting',
      'Textured slip-resistant interlocking deck stones',
      'Built-in side-wall stainless access ladder',
    ],
    quoteCategory: 'compound-design',
  },
  {
    id: 'shell-waterproofing-steps',
    title: 'Waterproofing & Residential Remodeling',
    category: 'construction',
    categoryLabel: 'Construction & Renovation',
    location: 'Kampala, Uganda',
    dimensions: '10m × 5m Residence Build',
    finish: 'Multi-Coat Waterproof Screed',
    image: '/assets/aistudio/image_393db0e3.png',
    imageAlt: 'Modren Experts crew waterproofing and plastering concrete walls and curved steps',
    featuredSpan: 'standard',
    description:
      'Mid-construction engineering phase demonstrating hand-formed curved entry steps, pressure-tested wall pipework, and polymer-modified waterproof cement rendering.',
    highlights: [
      'Monolithic poured concrete curves for zero weak joints',
      'Pre-embedded PVC return & vacuum lines before plastering',
      'Three-layer waterproofing test prior to tiling',
    ],
    quoteCategory: 'renovations',
  },
  {
    id: 'rebar-cage-engineering',
    title: 'Residential & Commercial Building Steelwork',
    category: 'construction',
    categoryLabel: 'Building Construction',
    location: 'Kampala, Uganda',
    dimensions: 'Multi-Storey Structure',
    finish: 'High-Tensile Steel Reinforcement',
    image: '/assets/aistudio/image_f4623d79.png',
    imageAlt: 'Modren Experts site engineers tying structural steel reinforcement columns during building construction',
    featuredSpan: 'standard',
    description:
      'Every Modren Experts building and pool project is anchored by disciplined steel reinforcement, concrete column casting, and transparent on-site material management.',
    highlights: [
      'Strict material accountability & daily progress reporting',
      'Certified high-tensile rebar tied to structural drawings',
      'Dedicated on-site foreman from foundation to handover',
    ],
    quoteCategory: 'construction-services',
  },
  {
    id: 'stone-waterfall-cutaway',
    title: 'Stone-Clad Waterfall Plunge Pool Model',
    category: 'waterfalls-fountains',
    categoryLabel: 'Waterfall & Pool',
    location: 'East Africa',
    dimensions: '7m × 3.5m',
    finish: 'Natural Stone Coping & Waterfall',
    image: '/assets/aistudio/image_b87c3cce.png',
    imageAlt: 'Architectural cutaway model of a stone-clad swimming pool with cascading waterfall wall',
    featuredSpan: 'standard',
    description:
      'Compact architectural pool specification combining dual stainless steel ladders, corner submerged steps, and a central stacked-stone cascading waterfall.',
    highlights: [
      'Ideal footprint for urban residential compounds',
      'Natural stone coping & exterior cladding',
      'Balanced shallow-to-deep depth transition',
    ],
    quoteCategory: 'swimming-pools',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-amanya',
    author: 'Amanya Derrick',
    meta: 'Verified Google Review',
    timeAgo: '9 months ago',
    projectType: 'Residential Swimming Pool',
    quote:
      'Outstanding quality and attention to detail — our pool is the highlight of our home! The team’s expertise and communication made the process seamless.',
  },
  {
    id: 'rev-muhumuza',
    author: 'Muhumuza Grace',
    meta: 'Local Guide · 3 Reviews · 9 Photos',
    timeAgo: '9 months ago',
    projectType: 'Residential Construction',
    quote:
      'A year ago, I contracted Modren Experts for a double storey and they never disappointed.',
    ownerReply: 'Good to hear that you liked the service.',
  },
  {
    id: 'rev-niwamanya',
    author: 'Niwamanya Brian',
    meta: 'Verified Google Review',
    timeAgo: '9 months ago',
    projectType: 'Custom Pool Build',
    quote:
      'Exceeded all expectations! Professional, reliable, and truly passionate about their work. Couldn’t ask for more from a swimming pool company.',
  },
  {
    id: 'rev-anne',
    author: 'Anne Sworo',
    meta: 'Verified Google Review',
    timeAgo: '9 months ago',
    projectType: 'Pool & Site Management',
    quote: 'Very efficient and trusted on material management.',
  },
  {
    id: 'rev-okanya',
    author: 'Okanya Kevin',
    meta: 'Verified Google Review · 3 Photos',
    timeAgo: '9 months ago',
    projectType: 'Structural Construction',
    quote:
      'Very experienced, honest, and professional construction contractors. They are worth to be trusted with construction projects.',
  },
  {
    id: 'rev-sengendo',
    author: 'Sengendo Alex',
    meta: 'Verified Google Review',
    timeAgo: '9 months ago',
    projectType: 'Swimming Pool Contractor',
    quote:
      'Excellent service... can’t ask for anything more of a swimming pool contractor. Very orderly and professional.',
    ownerReply:
      'We enjoy every bit of our work relationship with you. Thanks for helping us deliver works on time.',
  },
  {
    id: 'rev-kajura',
    author: 'Kajura Edmond',
    meta: 'Local Reviewer · 5 Photos',
    timeAgo: '9 months ago',
    projectType: 'Turnkey Pool Build',
    quote:
      'Speed and quality pools surely. I liked the quick turn around of the entire construction process.',
  },
  {
    id: 'rev-dontrigger',
    author: 'Don Trigger',
    meta: 'Verified Google Review',
    timeAgo: '9 months ago',
    projectType: 'Commercial & Building Construction',
    quote:
      'You are the best to construct any everlasting building. Owners of hotels without swimming pools — Modren Experts can do it for you.',
  },
  {
    id: 'rev-doreen',
    author: 'Doreen Tugume',
    meta: 'Verified Google Review',
    timeAgo: '9 months ago',
    projectType: 'Quality & Affordability',
    quote: 'Quality and affordability. Very satisfying delivery.',
  },
];

export const RATING_BREAKDOWN = [
  { stars: 5, percent: 94 },
  { stars: 4, percent: 5 },
  { stars: 3, percent: 1 },
  { stars: 2, percent: 0 },
  { stars: 1, percent: 0 },
];
