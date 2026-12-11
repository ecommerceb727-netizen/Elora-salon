export const SALON_IMAGES = {
  heroSalon: '/src/assets/images/hero_elora_salon_1797003904980.jpg',
  heroSlideHairSignature: '/src/assets/images/hero_slide_hair_signature_1797004414277.jpg',
  heroSlideStylistArtistry: '/src/assets/images/hero_slide_stylist_artistry_1797004415142.jpg',
  heroSlideBeautyEssentials: '/src/assets/images/hero_slide_beauty_essentials_1797004415088.jpg',
  heroSlideMomentAwaits: '/src/assets/images/hero_slide_moment_awaits_1797004415666.jpg',
  introCurtains: '/src/assets/images/intro_champagne_curtains_1797004415753.jpg',
  hairArtistry: '/src/assets/images/service_hair_artistry_1797003905166.jpg',
  signatureFacial: '/src/assets/images/service_signature_facial_1797003905593.jpg',
  botanicalCollection: '/src/assets/images/product_botanical_collection_1797003905987.jpg',
  silkElixir: '/src/assets/images/product_silk_elixir_1797003906723.jpg',
  stylistStudio: '/src/assets/images/stylist_portrait_studio_1797003906681.jpg',
} as const;

export const SALON_CONTACT = {
  brandName: 'Élora Beauty Lounge',
  tagline: 'Where Beauty Meets Its Most Beautiful Expression.',
  addressLine1: '[428 N. Canon Drive, Suite 210 — Placeholder Address]',
  addressCityStateZip: 'Beverly Hills, CA 90210',
  fullAddressPlaceholder: '[428 N. Canon Drive, Suite 210], Beverly Hills, CA 90210',
  isPlaceholderAddress: true,
  phoneDisplay: '(310) 555-0194',
  phoneHref: 'tel:+13105550194',
  email: 'concierge@elorabeautylounge.example',
  emailHref: 'mailto:concierge@elorabeautylounge.example',
  whatsappHref: 'https://wa.me/13105550194',
  instagramHandle: '@elorabeautylounge',
  instagramUrl: 'https://www.instagram.com/',
  facebookUrl: 'https://www.facebook.com/',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Beverly+Hills+CA+90210',
  hours: [
    {day: 'Monday', time: 'Closed (Private Atelier Education)'},
    {day: 'Tuesday – Friday', time: '9:30 AM – 7:00 PM'},
    {day: 'Saturday', time: '9:00 AM – 6:30 PM'},
    {day: 'Sunday', time: '10:00 AM – 5:00 PM'},
  ],
} as const;

export type ServiceCategory = 'Hair' | 'Color' | 'Styling' | 'Extensions' | 'Skincare';

export interface SalonService {
  id: string;
  name: string;
  category: ServiceCategory;
  startingPrice: number;
  duration: string;
  shortDescription: string;
  description: string;
  included: string[];
  image: string;
  featured?: boolean;
}

export const SALON_SERVICES: SalonService[] = [
  {
    id: 'haircut-styling',
    name: 'Haircut & Styling',
    category: 'Hair',
    startingPrice: 145,
    duration: '75 min',
    shortDescription: 'Precision tailored cut, detoxifying scalp cleanse, and our signature Beverly Hills blowout.',
    description:
      'Designed around your bone structure, natural texture, and daily styling habits. Your visit begins with an unhurried diagnostic consultation, followed by a warm botanical scalp cleanse, precision dry-and-wet shaping, and an effortless bouncy finish.',
    included: [
      'One-on-one texture & face-framing consultation',
      'Botanical scalp exfoliation & hydrating bath',
      'Precision sculptural cut & customized layering',
      'Round-brush signature blowout & silk finish',
    ],
    image: SALON_IMAGES.hairArtistry,
    featured: true,
  },
  {
    id: 'balayage-highlights',
    name: 'Balayage & Highlights',
    category: 'Color',
    startingPrice: 320,
    duration: '180 min',
    shortDescription: 'Sun-lit, hand-painted dimension customized for seamless grow-out and high-gloss luminosity.',
    description:
      'Hand-painted dimensional lightening tailored to complement your skin undertone and natural base. Every session incorporates bond-building protection throughout lifting and finishes with a custom pearl or honey gloss.',
    included: [
      'Custom tonal mapping & undertone consultation',
      'Ammonia-free bond-multiplying additive in every bowl',
      'Root melt & custom pH-balanced demi-permanent gloss',
      'Silk-press or soft-wave editorial finish',
    ],
    image: SALON_IMAGES.hairArtistry,
    featured: true,
  },
  {
    id: 'hair-coloring',
    name: 'Hair Coloring',
    category: 'Color',
    startingPrice: 195,
    duration: '120 min',
    shortDescription: 'Rich single-process pigment, luminous gray coverage, and mirror-shine tonal glazing.',
    description:
      'Formulated with botanical oils and micro-pigments for multi-faceted, fade-resistant color from root to tip. Ideal for refreshing richness, seamless gray blending, or shifting into warm espresso, chestnut, or golden bronde tones.',
    included: [
      'Bespoke pigment formulation & strand integrity check',
      'Gentle oil-infused color application',
      'Post-color cuticle-sealing hydration mask',
      'Signature blowout & UV color-shield mist',
    ],
    image: SALON_IMAGES.heroSalon,
  },
  {
    id: 'hair-extensions',
    name: 'Hair Extensions',
    category: 'Extensions',
    startingPrice: 680,
    duration: '180 min',
    shortDescription: 'Ultra-discreet hand-tied wefts and keratin-bond lengthening calibrated to your exact shade.',
    description:
      'Virtually undetectable 100% Remy European human hair extensions custom-colored and blended into your natural haircut. Engineered for lightweight comfort, zero tension on follicles, and natural movement.',
    included: [
      'Shade matching & density blueprint consultation',
      'Custom color toning of extension hair to match seamlessly',
      'Precision placement & razor-blended layering',
      'At-home brush & sulfate-free maintenance guide',
    ],
    image: SALON_IMAGES.hairArtistry,
  },
  {
    id: 'luxury-blowout',
    name: 'Luxury Blowout',
    category: 'Styling',
    startingPrice: 95,
    duration: '60 min',
    shortDescription: 'Weightless volume, satin smoothness, or editorial waves built to last through three days.',
    description:
      'Elevate any week or red-carpet evening with our signature Beverly Hills blowout. Features an aromatic tension-melting scalp massage, protective thermal veil, and tailored brush work for lasting bounce.',
    included: [
      'Clarifying & moisturizing double cleanse',
      'Five-minute warm rose-oil scalp ritual',
      'Heat-activated volume or frizz-control elixir',
      'Choice of sleek glass finish, voluminous bounce, or soft waves',
    ],
    image: SALON_IMAGES.heroSalon,
    featured: true,
  },
  {
    id: 'deep-conditioning',
    name: 'Deep Conditioning',
    category: 'Hair',
    startingPrice: 110,
    duration: '60 min',
    shortDescription: 'Intensive molecular lipid and keratin restoration under gentle micro-mist steam.',
    description:
      'A restorative sanctuary treatment for color-treated, heat-stressed, or dry strands. Micro-mist hydration opens the cuticle to infuse biomimetic ceramides, camellia oil, and silk amino acids deep into the cortex.',
    included: [
      'Microscopic hair porosity assessment',
      'Warm botanical steam & amino-lipid infusion',
      'Neck & shoulder aromatherapy towel compress',
      'Polished blowout to seal smoothness',
    ],
    image: SALON_IMAGES.botanicalCollection,
  },
  {
    id: 'signature-facial',
    name: 'Signature Facial',
    category: 'Skincare',
    startingPrice: 215,
    duration: '75 min',
    shortDescription: 'Custom barrier-restoring facial with lymphatic sculpting massage and LED radiance therapy.',
    description:
      'A deeply restorative 75-minute facial tailored to your skin in real time. Combines gentle enzymatic resurfacing, ultrasonic pore refinement, sculpted facial gua sha, and medical-grade calming serums.',
    included: [
      'Diagnostic skin hydration & barrier analysis',
      'Warm double cleanse & lactic-enzyme polish',
      '20-minute buccal & lymphatic sculpting massage',
      'Custom hydro-jelly mask & LED red-light therapy',
    ],
    image: SALON_IMAGES.signatureFacial,
    featured: true,
  },
  {
    id: 'anti-aging-facial',
    name: 'Anti-Aging Facial',
    category: 'Skincare',
    startingPrice: 275,
    duration: '90 min',
    shortDescription: 'Microcurrent contour lifting, peptide cryo-infusion, and collagen-supporting firming ritual.',
    description:
      'Our premier age-defying treatment uniting gentle non-invasive microcurrent toning with bio-fermented peptides and oxygen dome therapy. Leaves skin visibly lifted, plump, and camera-ready with zero downtime.',
    included: [
      'Precision microcurrent jawline & cheekbone sculpting',
      'Concentrated marine collagen & peptide infusion',
      'Cooling rose-quartz cryo-globe drainage',
      'Décolleté & hand renewing massage',
    ],
    image: SALON_IMAGES.signatureFacial,
  },
];

export interface StylistProfile {
  id: string;
  name: string;
  title: string;
  experience: string;
  specialties: string[];
  bio: string;
  philosophy: string;
  instagramHandle: string;
  instagramUrl: string;
  image: string;
  imagePosition: string;
  featuredServiceId: string;
}

export const TEAM_MEMBERS: StylistProfile[] = [
  {
    id: 'claire-vanderbilt',
    name: 'Claire Vanderbilt',
    title: 'Founder & Creative Color Director',
    experience: '14 Years Experience',
    specialties: ['Dimensional Balayage', 'Lived-In Blonde', 'Corrective Color'],
    bio: 'Trained in New York and Paris before establishing Élora Beauty Lounge in Beverly Hills, Claire is celebrated for low-maintenance, sunlit color that grows out effortlessly for months. Her editorial eye balances warm California light with rich, healthy hair integrity.',
    philosophy: 'Great color never fights your natural texture—it illuminates it.',
    instagramHandle: '@claire.elora',
    instagramUrl: 'https://www.instagram.com/',
    image: SALON_IMAGES.stylistStudio,
    imagePosition: '18% 18%',
    featuredServiceId: 'balayage-highlights',
  },
  {
    id: 'margot-ellison',
    name: 'Margot Ellison',
    title: 'Master Stylist & Extension Specialist',
    experience: '11 Years Experience',
    specialties: ['Architectural Haircuts', 'Hand-Tied Extensions', 'Red-Carpet Blowouts'],
    bio: 'With over a decade shaping bespoke silhouettes for private clientele and editorial campaigns in Los Angeles, Margot specializes in weightless precision cuts and undetectable hand-tied extensions tailored to fine and medium hair.',
    philosophy: 'True luxury is a haircut that falls effortlessly into place on a Tuesday morning.',
    instagramHandle: '@margot.elora',
    instagramUrl: 'https://www.instagram.com/',
    image: SALON_IMAGES.stylistStudio,
    imagePosition: '50% 15%',
    featuredServiceId: 'haircut-styling',
  },
  {
    id: 'elena-solis',
    name: 'Elena Solis',
    title: 'Lead Aesthetician & Skin Ritualist',
    experience: '9 Years Experience',
    specialties: ['Sculptural Facial Massage', 'Barrier Renewal', 'Microcurrent Lifting'],
    bio: 'A licensed California clinical aesthetician trained in holistic European facial sculpting, Elena blends calming touch with results-driven actives. Her treatments restore calm, dewy luminosity without aggressive peeling or downtime.',
    philosophy: 'Radiant skin begins when the nervous system is finally allowed to exhale.',
    instagramHandle: '@elena.elora',
    instagramUrl: 'https://www.instagram.com/',
    image: SALON_IMAGES.stylistStudio,
    imagePosition: '82% 18%',
    featuredServiceId: 'signature-facial',
  },
];

export interface TransformationItem {
  id: string;
  title: string;
  service: string;
  stylistName: string;
  beforeSummary: string;
  afterSummary: string;
  duration: string;
  beforeTone: string;
  afterTone: string;
  image: string;
}

export const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: 'champagne-balayage',
    title: 'Brassy Grown-Out Blonde to Champagne Dimension',
    service: 'Balayage & Bond Gloss',
    stylistName: 'Claire Vanderbilt',
    beforeSummary: '9-month harsh line of demarcation with oxidized warm mid-lengths and dehydrated ends.',
    afterSummary: 'Seamless root smudge, hand-painted champagne ribbons, and restored mirror shine.',
    duration: '3 Hours',
    beforeTone: '#9C826B',
    afterTone: '#D9BDB7',
    image: SALON_IMAGES.hairArtistry,
  },
  {
    id: 'silk-density-cut',
    title: 'Fine Collarbone Cut & Hand-Tied Volume',
    service: 'Architectural Cut + 1 Row Extensions',
    stylistName: 'Margot Ellison',
    beforeSummary: 'Sparse perimeter with heat breakage around the face frame.',
    afterSummary: 'Full, softly layered collarbone silhouette with bespoke caramel-ash blending.',
    duration: '2.5 Hours',
    beforeTone: '#7B675B',
    afterTone: '#B69A70',
    image: SALON_IMAGES.heroSalon,
  },
  {
    id: 'barrier-glow-ritual',
    title: 'Sensitized Skin to Dewy Glass Radiance',
    service: 'Signature Sculptural Facial',
    stylistName: 'Elena Solis',
    beforeSummary: 'Dullness, cheekbone puffiness, and compromised moisture barrier.',
    afterSummary: 'Lifted jawline contour, calmed redness, and deeply hydrated luminous finish.',
    duration: '75 Minutes',
    beforeTone: '#C8B8AD',
    afterTone: '#E8DDD0',
    image: SALON_IMAGES.signatureFacial,
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  clientDetail: string;
  serviceTaken: string;
  outcome: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'After years of leaving salons with over-processed highlights, Claire gave me the softest, healthiest honey-champagne balayage of my life. Four months later, the grow-out still looks intentional.',
    clientName: 'Lauren Whitmore',
    clientDetail: 'Creative Producer · Holmby Hills',
    serviceTaken: 'Balayage & Highlights',
    outcome: 'Seamless 16-week grow-out',
  },
  {
    id: 't2',
    quote:
      'Every detail at Élora feels serene rather than rushed. Elena’s 90-minute Anti-Aging Facial lifted my cheekbones before a charity gala with zero irritation and an unmistakable glow.',
    clientName: 'Dr. Camille Sterling',
    clientDetail: 'Private Practice Physician · Beverly Hills',
    serviceTaken: 'Anti-Aging Facial',
    outcome: 'Zero-downtime event radiance',
  },
  {
    id: 't3',
    quote:
      'Margot is an artist with fine hair. My precision cut and single-row extensions feel completely weightless, and nobody—not even my closest friends—can spot where my hair ends.',
    clientName: 'Natalie Henderson',
    clientDetail: 'Interior Architect · Brentwood',
    serviceTaken: 'Haircut & Hand-Tied Extensions',
    outcome: 'Natural volume in 1 session',
  },
];
