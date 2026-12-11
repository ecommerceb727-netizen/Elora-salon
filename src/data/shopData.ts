import {SALON_IMAGES} from './salonData';

export type ProductCategory =
  | 'Shampoo'
  | 'Conditioner'
  | 'Hair Masks'
  | 'Hair Treatments'
  | 'Hair Styling'
  | 'Skincare'
  | 'Beauty Accessories'
  | 'Gift Sets';

export type HairConcern =
  | 'Hydration'
  | 'Color Protection'
  | 'Repair & Strength'
  | 'Volume & Shine'
  | 'Sensitive Scalp'
  | 'Radiance & Barrier';

export type ProductType = 'Cleanse' | 'Treat' | 'Style' | 'Skincare' | 'Tools & Sets';

export interface ShopProduct {
  id: string;
  name: string;
  brand: 'Élora Atelier' | 'Maison Lumière' | 'Solstice Botanicals' | 'Vespera Skin';
  category: ProductCategory;
  productType: ProductType;
  concerns: HairConcern[];
  price: number;
  size: string;
  rating: number;
  reviewCount: number;
  popularity: number;
  isNew?: boolean;
  tag?: string;
  shortDescription: string;
  description: string;
  keyIngredients: string[];
  howToUse: string;
  image?: string;
  visualType: 'photo' | 'vessel';
  vesselStyle: 'frosted-bottle' | 'espresso-pump' | 'ceramic-jar' | 'amber-dropper' | 'rose-mist' | 'gold-brush' | 'coffret-box' | 'silk-wrap';
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'velvet-nectar-shampoo',
    name: 'Cedar & Bergamot Nourishing Shampoo',
    brand: 'Élora Atelier',
    category: 'Shampoo',
    productType: 'Cleanse',
    concerns: ['Hydration', 'Color Protection'],
    price: 48,
    size: '250 ml / 8.5 fl oz',
    rating: 4.9,
    reviewCount: 142,
    popularity: 98,
    tag: 'Salon Bestseller',
    shortDescription: 'Sulfate-free creamy botanical cleanser that protects salon color while restoring weightless bounce.',
    description:
      'Developed in our Beverly Hills backbar, this pH-balanced cleanser lifts buildup gently with oat amino acids while cold-pressed bergamot, cedarwood, and hibiscus flower keep gloss treatments vibrant longer.',
    keyIngredients: ['Oat Amino Acids', 'Cold-Pressed Bergamot', 'Hibiscus Extract', 'Pro-Vitamin B5'],
    howToUse: 'Emulsify a quarter-sized amount between wet palms, massage gently into the scalp for 60 seconds, and rinse thoroughly.',
    image: SALON_IMAGES.botanicalCollection,
    visualType: 'photo',
    vesselStyle: 'frosted-bottle',
  },
  {
    id: 'silk-repair-conditioner',
    name: 'Silk Peptide Repair Conditioner',
    brand: 'Élora Atelier',
    category: 'Conditioner',
    productType: 'Cleanse',
    concerns: ['Repair & Strength', 'Hydration'],
    price: 52,
    size: '250 ml / 8.5 fl oz',
    rating: 4.8,
    reviewCount: 118,
    popularity: 95,
    shortDescription: 'Velvety detangling conditioner rich in biomimetic ceramides for silky, frizz-free movement.',
    description:
      'Restores elasticity to fine and medium-thick strands without heavy silicones. Biomimetic silk peptides smooth lifted cuticles so brushes glide effortlessly through damp hair.',
    keyIngredients: ['Biomimetic Silk Peptides', 'Camellia Seed Oil', 'Squalane', 'Rice Protein'],
    howToUse: 'Apply from mid-lengths to ends after cleansing. Leave on for 2 to 3 minutes before rinsing with cool water.',
    visualType: 'vessel',
    vesselStyle: 'espresso-pump',
  },
  {
    id: 'ceramic-lipid-mask',
    name: 'Intensive Ceramide Hair Mask',
    brand: 'Maison Lumière',
    category: 'Hair Masks',
    productType: 'Treat',
    concerns: ['Repair & Strength', 'Color Protection'],
    price: 74,
    size: '150 ml / 5.1 fl oz',
    rating: 4.9,
    reviewCount: 94,
    popularity: 92,
    tag: 'Stylist Favorite',
    shortDescription: 'Weekly intensive restoration treatment for bleached, balayaged, or heat-styled hair.',
    description:
      'Housed in a refillable matte ceramic jar, this rich whipped treatment rebuilds disulfide bonds and seals split ends after just ten minutes.',
    keyIngredients: ['Triple Ceramide Complex', 'Shea Butter Esters', 'Hydrolyzed Keratin', 'White Tea'],
    howToUse: 'Once weekly, work generously through towel-dried hair, comb through with a wide-tooth comb, wait 10 minutes, and rinse.',
    visualType: 'vessel',
    vesselStyle: 'ceramic-jar',
  },
  {
    id: 'botanica-luminous-serum',
    name: 'Botanica Luminous Hair Serum',
    brand: 'Solstice Botanicals',
    category: 'Hair Treatments',
    productType: 'Treat',
    concerns: ['Volume & Shine', 'Color Protection'],
    price: 68,
    size: '50 ml / 1.7 fl oz',
    rating: 4.9,
    reviewCount: 164,
    popularity: 99,
    isNew: true,
    tag: 'Signature Formula',
    shortDescription: 'Featherlight golden elixir with argan, neroli, and jojoba for glass-like hair sheen.',
    description:
      'Two drops transform dull ends into light-catching silk while shielding against UV oxidation and thermal styling up to 450°F.',
    keyIngredients: ['Moroccan Argan Oil', 'Neroli Blossom', 'Golden Jojoba', 'Vitamin E'],
    howToUse: 'Warm 1–3 drops in palms and smooth through damp ends before blow-drying, or tap lightly onto dry waves.',
    image: SALON_IMAGES.silkElixir,
    visualType: 'photo',
    vesselStyle: 'amber-dropper',
  },
  {
    id: 'rose-algae-facial-mist',
    name: 'Rose & Algae Balancing Facial Mist',
    brand: 'Vespera Skin',
    category: 'Skincare',
    productType: 'Skincare',
    concerns: ['Radiance & Barrier', 'Hydration'],
    price: 58,
    size: '100 ml / 3.4 fl oz',
    rating: 4.8,
    reviewCount: 83,
    popularity: 88,
    isNew: true,
    shortDescription: 'Micro-fine Damascus rose hydrosol and marine algae mist to calm redness and plump skin.',
    description:
      'Used inside every Élora facial suite to prep skin before serums or refresh makeup mid-afternoon without disturbing SPF.',
    keyIngredients: ['Damascus Rose Hydrosol', 'Red Marine Algae', 'Niacinamide', 'Panthenol'],
    howToUse: 'Mist 3–4 sprays across clean skin morning and evening before applying serums, or anytime skin feels tight.',
    visualType: 'vessel',
    vesselStyle: 'rose-mist',
  },
  {
    id: 'calm-scalp-clarifying-shampoo',
    name: 'White Willow Gentle Scalp Shampoo',
    brand: 'Solstice Botanicals',
    category: 'Shampoo',
    productType: 'Cleanse',
    concerns: ['Sensitive Scalp', 'Volume & Shine'],
    price: 46,
    size: '250 ml / 8.5 fl oz',
    rating: 4.7,
    reviewCount: 67,
    popularity: 81,
    shortDescription: 'Micro-exfoliating willow bark cleanser that soothes dry scalps and lifts root flatness.',
    description:
      'Balances scalp microbiome health without stripping natural lipids, giving fine roots airy lift that stays fresh between washes.',
    keyIngredients: ['White Willow Bark', 'Chamomile Distillate', 'Peppermint Leaf', 'Zinc PCA'],
    howToUse: 'Apply directly along the part line on soaked hair, massage gently with fingertips, and rinse.',
    visualType: 'vessel',
    vesselStyle: 'frosted-bottle',
  },
  {
    id: 'cashmere-blowout-cream',
    name: 'Cashmere Thermal Blowout Cream',
    brand: 'Maison Lumière',
    category: 'Hair Styling',
    productType: 'Style',
    concerns: ['Volume & Shine', 'Hydration'],
    price: 44,
    size: '150 ml / 5.1 fl oz',
    rating: 4.8,
    reviewCount: 109,
    popularity: 90,
    shortDescription: 'Memory-hold styling cream for humidity-proof smoothness and round-brush movement.',
    description:
      'Cuts blow-dry time while wrapping each strand in a weightless shield against coastal California humidity and frizz.',
    keyIngredients: ['Amaranth Seed Extract', 'Thermal Polymer Shield', 'Sweet Almond Milk'],
    howToUse: 'Distribute a pearl-sized amount through damp sections prior to round-brush blow-drying.',
    visualType: 'vessel',
    vesselStyle: 'espresso-pump',
  },
  {
    id: 'sculpt-texture-veil',
    name: 'Dry Champagne Texture Mist',
    brand: 'Maison Lumière',
    category: 'Hair Styling',
    productType: 'Style',
    concerns: ['Volume & Shine'],
    price: 42,
    size: '200 ml / 6.7 fl oz',
    rating: 4.7,
    reviewCount: 76,
    popularity: 84,
    shortDescription: 'Invisible dry finishing spray for tousled editorial volume without chalky residue.',
    description:
      'Delivers touchable grip and airy crown lift in seconds—never stiff, sticky, or matte-dull.',
    keyIngredients: ['Zeolite Volcanic Mineral', 'Sunflower Seed Extract', 'Silk Amino Complex'],
    howToUse: 'Shake well and mist 8 inches from dry roots and mid-lengths, tousling upward with fingertips.',
    visualType: 'vessel',
    vesselStyle: 'frosted-bottle',
  },
  {
    id: 'peptide-barrier-cream',
    name: 'Vespera Barrier Peptide Cream',
    brand: 'Vespera Skin',
    category: 'Skincare',
    productType: 'Skincare',
    concerns: ['Radiance & Barrier', 'Hydration'],
    price: 112,
    size: '50 ml / 1.7 fl oz',
    rating: 4.9,
    reviewCount: 131,
    popularity: 94,
    tag: 'Esthetician Pick',
    shortDescription: 'Rich yet breathable bio-peptide moisturizer engineered for post-facial luminous skin.',
    description:
      'Locks in clinical hydration for 24 hours while calming reactive skin and softening fine dehydration lines.',
    keyIngredients: ['Copper Tripeptide-1', 'Ectoin', 'Oat Ceramides', 'Centella Asiatica'],
    howToUse: 'Press a dime-sized amount over face and neck morning and night as the final step before SPF.',
    visualType: 'vessel',
    vesselStyle: 'ceramic-jar',
  },
  {
    id: 'night-bond-recovery-elixir',
    name: 'Overnight Bond Recovery Treatment',
    brand: 'Élora Atelier',
    category: 'Hair Treatments',
    productType: 'Treat',
    concerns: ['Repair & Strength', 'Color Protection'],
    price: 64,
    size: '100 ml / 3.4 fl oz',
    rating: 4.9,
    reviewCount: 89,
    popularity: 87,
    isNew: true,
    shortDescription: 'No-rinse pillow-safe overnight serum that repairs split ends while you sleep.',
    description:
      'Absorbs cleanly into hair fibers within two minutes, working overnight to strengthen fragile lengths and leave zero residue on silk pillowcases.',
    keyIngredients: ['Pea Peptide Complex', 'Moringa Seed Oil', 'Hyaluronic Micro-Spheres'],
    howToUse: 'Smooth 2 pumps through dry mid-lengths and ends before bed; wake up to softer, detangled hair.',
    visualType: 'vessel',
    vesselStyle: 'amber-dropper',
  },
  {
    id: 'brass-detangling-comb-set',
    name: 'Mulberry Silk & Acetate Comb Duo',
    brand: 'Élora Atelier',
    category: 'Beauty Accessories',
    productType: 'Tools & Sets',
    concerns: ['Repair & Strength', 'Volume & Shine'],
    price: 56,
    size: '2-Piece Atelier Set',
    rating: 4.8,
    reviewCount: 62,
    popularity: 79,
    shortDescription: 'Hand-carved tortoiseshell acetate wide-tooth comb paired with a 22-momme silk scrunchie.',
    description:
      'Prevents mechanical breakage when detangling wet conditioning masks and secures loose overnight waves without creasing.',
    keyIngredients: ['22-Momme Mulberry Silk', 'Plant-Based Cellulose Acetate'],
    howToUse: 'Use the wide-tooth comb exclusively from ends upward in the shower while conditioner is coated on hair.',
    visualType: 'vessel',
    vesselStyle: 'gold-brush',
  },
  {
    id: 'beverly-ritual-gift-set',
    name: 'The Beverly Hills Signature Ritual Set',
    brand: 'Élora Atelier',
    category: 'Gift Sets',
    productType: 'Tools & Sets',
    concerns: ['Hydration', 'Color Protection', 'Volume & Shine'],
    price: 158,
    size: 'Full-Size Trio (3 × Items)',
    rating: 5.0,
    reviewCount: 54,
    popularity: 96,
    tag: 'Complimentary Gift Box',
    shortDescription: 'Our complete 3-step hair ritual presented in a keepsake linen-embossed champagne coffret.',
    description:
      'Unites our Cedar & Bergamot Shampoo (250ml), Silk Peptide Conditioner (250ml), and Intensive Ceramide Mask (150ml) at a 10% curated savings.',
    keyIngredients: ['Full-Size Cleanser', 'Full-Size Conditioner', 'Full-Size Ceramic Mask'],
    howToUse: 'Follow the three-step Élora wash day ritual for mirror-gloss shine and salon-grade softness.',
    image: SALON_IMAGES.botanicalCollection,
    visualType: 'photo',
    vesselStyle: 'coffret-box',
  },
];

export const SHOP_CATEGORIES: ProductCategory[] = [
  'Shampoo',
  'Conditioner',
  'Hair Masks',
  'Hair Treatments',
  'Hair Styling',
  'Skincare',
  'Beauty Accessories',
  'Gift Sets',
];

export const SHOP_BRANDS = [
  'Élora Atelier',
  'Maison Lumière',
  'Solstice Botanicals',
  'Vespera Skin',
] as const;

export const HAIR_CONCERNS: HairConcern[] = [
  'Hydration',
  'Color Protection',
  'Repair & Strength',
  'Volume & Shine',
  'Sensitive Scalp',
  'Radiance & Barrier',
];

export const PRODUCT_TYPES: ProductType[] = [
  'Cleanse',
  'Treat',
  'Style',
  'Skincare',
  'Tools & Sets',
];
