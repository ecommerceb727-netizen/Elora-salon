import {SALON_IMAGES} from './salonData';

export type JournalTopic =
  | 'Healthy Hair Secrets'
  | 'Modern Hair Color Trends'
  | 'Skincare Routines'
  | 'Professional Haircare Tips'
  | 'Beauty and Self-Care';

export interface JournalArticle {
  slug: string;
  title: string;
  topic: JournalTopic;
  readingTime: string;
  publishedDate: string;
  authorName: string;
  authorRole: string;
  excerpt: string;
  image: string;
  featured?: boolean;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  takeaway: string;
}

export const JOURNAL_TOPICS: JournalTopic[] = [
  'Healthy Hair Secrets',
  'Modern Hair Color Trends',
  'Skincare Routines',
  'Professional Haircare Tips',
  'Beauty and Self-Care',
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'quiet-luxury-balayage-beverly-hills-color-trends',
    title: 'Quiet Luxury Hair Color: Why Soft Champagne Dimension Is Replacing Stark Highlights',
    topic: 'Modern Hair Color Trends',
    readingTime: '5 min read',
    publishedDate: 'November 18, 2026',
    authorName: 'Claire Vanderbilt',
    authorRole: 'Founder & Creative Color Director',
    excerpt:
      'High-maintenance bleaching sessions are giving way to luminous, lived-in ribboning that honors natural undertone and grows out gracefully over four months.',
    image: SALON_IMAGES.hairArtistry,
    featured: true,
    sections: [
      {
        heading: 'The Shift Toward Seamless Grow-Out',
        paragraphs: [
          'Across Beverly Hills and coastal California, our clients are asking for hair color that looks even better at week ten than it does on day one. Instead of harsh foil lines right against the scalp, modern dimensional balayage feathers fine ribbons of warmth and pearl just below a softly diffused root shadow.',
          'The result feels effortless, expensive, and deeply flattering in natural daylight—allowing women with demanding schedules to visit the color chair every twelve to sixteen weeks rather than every four.',
        ],
      },
      {
        heading: 'Matching Undertone Instead of Chasing One Shade',
        paragraphs: [
          'True luxury color never fights your complexion. Warm olive and golden skin tones glow beside honeyed almond and toasted caramel ribbons, whereas cool porcelain complexions come alive with sheer champagne and neutral beige tones.',
          'During every Élora color consultation, we evaluate natural eye color, jewelry preference, and sunlight exposure before mixing a single ounce of gloss.',
        ],
      },
      {
        heading: 'Bond Protection Is Non-Negotiable',
        paragraphs: [
          'Shine is the ultimate indicator of healthy color. By pairing low-volume developer with bond-multiplying additives and an acidic demi-permanent glaze at the bowl, light reflects smoothly off every cuticle without dryness.',
        ],
      },
    ],
    takeaway: 'Ask your colorist for a diffused root melt and an acidic shine gloss between full lightening appointments.',
  },
  {
    slug: 'healthy-hair-secrets-scalp-microbiome-ritual',
    title: 'Healthy Hair Secrets Start at the Scalp: The Three-Step Wash Day Reset',
    topic: 'Healthy Hair Secrets',
    readingTime: '4 min read',
    publishedDate: 'November 4, 2026',
    authorName: 'Margot Ellison',
    authorRole: 'Master Stylist & Extension Specialist',
    excerpt:
      'Why treating your scalp like facial skin—with gentle enzymatic cleansing and cooler rinse temperatures—transforms shine and volume within two weeks.',
    image: SALON_IMAGES.botanicalCollection,
    sections: [
      {
        heading: 'Double Cleansing Without Stripping',
        paragraphs: [
          'Dry shampoo, urban pollution, and mineral buildup from hard water quietly weigh down the hair follicle. Rather than scrubbing aggressively with sulfates, perform two gentle, thorough cleanses with lukewarm water and fingertips—never fingernails.',
          'The first wash dissolves surface oils and styling residue; the second creates a plush, cushiony lather that actually reaches the scalp skin.',
        ],
      },
      {
        heading: 'Squeeze Out Excess Water Before Masking',
        paragraphs: [
          'Applying an intensive hair mask to dripping-wet hair dilutes the active ceramides before they can penetrate. Gently press moisture out with a microfiber or smooth cotton towel, then comb your treatment cleanly through mid-lengths and ends.',
        ],
      },
      {
        heading: 'Cool-Mist Cuticle Sealing',
        paragraphs: [
          'Finishing your shower with ten seconds of cool water flattens lifted cuticle scales, visibly boosting light reflection before you even pick up a blow dryer.',
        ],
      },
    ],
    takeaway: 'Swap vigorous towel rubbing for gentle squeezing and dedicate 60 full seconds to your scalp massage.',
  },
  {
    slug: 'evening-skin-barrier-routine-california-climate',
    title: 'How to Rebuild a Calm, Glass-Like Skin Barrier in Dry Southern California Air',
    topic: 'Skincare Routines',
    readingTime: '6 min read',
    publishedDate: 'October 22, 2026',
    authorName: 'Elena Solis',
    authorRole: 'Lead Aesthetician & Skin Ritualist',
    excerpt:
      'Over-exfoliation is the number-one culprit behind dullness and sensitivity. Here is the restorative evening ritual we recommend to every facial guest.',
    image: SALON_IMAGES.signatureFacial,
    sections: [
      {
        heading: 'Pause the Daily Acid Overload',
        paragraphs: [
          'Many guests arrive in our treatment room layering strong retinoids, glycolic toners, and vitamin C serums simultaneously—wondering why their cheeks still feel tight and flaky. When your lipid barrier is compromised, active ingredients trigger inflammation rather than glow.',
        ],
      },
      {
        heading: 'Layer Hydration on Damp Skin',
        paragraphs: [
          'Immediately after cleansing, mist your face with a soothing rose and marine algae hydrosol, then press in a peptide-rich barrier cream while skin is still dewy. Damp application traps water inside the stratum corneum for lasting plumpness by morning.',
        ],
      },
      {
        heading: 'Two Minutes of Lymphatic Drainage',
        paragraphs: [
          'Using light upward strokes along the jawline and sweeping softly down the sides of the neck reduces morning puffiness and releases jaw tension held through busy workdays.',
        ],
      },
    ],
    takeaway: 'Keep active exfoliation to two evenings per week and prioritize ceramide-rich hydration on the nights in between.',
  },
  {
    slug: 'professional-blowout-longevity-tips',
    title: 'How to Make Your Salon Blowout Last Four Days Without Heavy Hair Spray',
    topic: 'Professional Haircare Tips',
    readingTime: '4 min read',
    publishedDate: 'October 9, 2026',
    authorName: 'Margot Ellison',
    authorRole: 'Master Stylist & Extension Specialist',
    excerpt:
      'From silk pillowcase tension to cooling pins and dry texture mist timing, discover the quiet salon habits that preserve volume for days.',
    image: SALON_IMAGES.heroSalon,
    sections: [
      {
        heading: 'Let Each Section Cool Completely',
        paragraphs: [
          'Hydrogen bonds inside the hair shaft set into their new shape as hair cools—not while it is hot. Allowing round-brush curls to cool pinned or clipped in your palm for sixty seconds locks in twice the bounce without crunchy sprays.',
        ],
      },
      {
        heading: 'Prevent Friction While You Sleep',
        paragraphs: [
          'Swap cotton pillowcases for 22-momme mulberry silk and gather hair into a loose high twist secured with a silk scrunchie. Reducing overnight friction preserves both smoothness and extension longevity.',
        ],
      },
    ],
    takeaway: 'Apply a light dry texture mist on day one—when hair is freshly clean—to absorb oils proactively before hair turns flat.',
  },
  {
    slug: 'unhurried-beauty-self-care-ritual',
    title: 'The Art of the Unhurried Hour: Turning Daily Grooming Into Grounded Self-Care',
    topic: 'Beauty and Self-Care',
    readingTime: '5 min read',
    publishedDate: 'September 27, 2026',
    authorName: 'Elena Solis',
    authorRole: 'Lead Aesthetician & Skin Ritualist',
    excerpt:
      'Why stepping away from screens for a sensory botanical ritual restores both outer radiance and mental clarity.',
    image: SALON_IMAGES.silkElixir,
    sections: [
      {
        heading: 'Ritual Versus Routine',
        paragraphs: [
          'A routine is something you rush through before emails; a ritual asks for five unhurried minutes of presence. Warming two drops of neroli hair oil between your hands and inhaling deeply before smoothing your ends signals calm to the nervous system.',
        ],
      },
      {
        heading: 'Designing a Serene Home Sanctuary',
        paragraphs: [
          'Clear visual clutter from your vanity, keep only three purposeful essentials within reach, and reserve Sunday evenings for a warm botanical mask and herbal tea.',
        ],
      },
    ],
    takeaway: 'Choose two intentional minutes of stillness during your evening skincare or hair brushing routine tonight.',
  },
];

export interface FaqItem {
  id: string;
  category:
    | 'Booking Appointments'
    | 'Cancellation Policies'
    | 'Pricing & Consultations'
    | 'Hair Color & Extensions'
    | 'Skincare Treatments'
    | 'Payments, Gift Cards & Hours';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-booking',
    category: 'Booking Appointments',
    question: 'How far in advance should I request an appointment?',
    answer:
      'For weekend color sessions, balayage transformations, and hand-tied extension installations, we recommend requesting your appointment 2 to 3 weeks in advance. Weekday blowouts, haircuts, and facials often have availability within 3 to 5 days.',
  },
  {
    id: 'faq-booking-confirm',
    category: 'Booking Appointments',
    question: 'How does the online booking inquiry process work?',
    answer:
      'When you submit an appointment request on our Booking page, your preferred service, beauty expert, date, and time are logged immediately in our concierge ledger with a unique reference code. Our Beverly Hills front desk reviews your request and finalizes confirmation.',
  },
  {
    id: 'faq-cancellation',
    category: 'Cancellation Policies',
    question: 'What is Élora Beauty Lounge’s cancellation and rescheduling policy?',
    answer:
      'We kindly request at least 48 hours notice to reschedule or cancel any color, extension, or facial appointment, and 24 hours notice for haircuts and blowouts. Late cancellations within 24 hours may incur a 50% service fee so our artists’ reserved time is respected.',
  },
  {
    id: 'faq-late',
    category: 'Cancellation Policies',
    question: 'What happens if I am running late in Beverly Hills traffic?',
    answer:
      'Please call our concierge desk as soon as possible. We offer a 15-minute grace period; beyond 15 minutes, we may need to adjust your service (such as skipping a formal blowout) or reschedule to avoid delaying the next guest.',
  },
  {
    id: 'faq-pricing',
    category: 'Pricing & Consultations',
    question: 'Why are service prices listed as starting prices?',
    answer:
      'Because every head of hair is unique, listed rates reflect our base starting price. Final pricing may depend on hair length, hair density, existing color history, extra product bowls required, and stylist experience tier. We always confirm a transparent quote before beginning.',
  },
  {
    id: 'faq-consultations',
    category: 'Pricing & Consultations',
    question: 'Do you offer complimentary hair consultations?',
    answer:
      'Every appointment begins with a thorough 15-minute consultation. Dedicated standalone consultations for major color corrections or custom extension shade matching are complimentary and can be requested via our Booking or Contact page.',
  },
  {
    id: 'faq-color',
    category: 'Hair Color & Extensions',
    question: 'How should I prepare for a balayage or hair coloring appointment?',
    answer:
      'Please arrive with clean, dry hair washed within the past 24 to 48 hours and free of heavy dry shampoo, root cover-up sprays, or waxes. Bring 2–3 inspiration photos showing tones you love—and even one example of tones you want to avoid.',
  },
  {
    id: 'faq-extensions',
    category: 'Hair Color & Extensions',
    question: 'How long do hand-tied hair extensions last between move-ups?',
    answer:
      'With proper sulfate-free care and gentle brushing, hand-tied wefts require maintenance move-ups every 6 to 8 weeks, while the 100% Remy European hair itself can be reused for 6 to 9 months.',
  },
  {
    id: 'faq-skincare',
    category: 'Skincare Treatments',
    question: 'Can I book a Signature or Anti-Aging Facial if I have sensitive skin?',
    answer:
      'Yes. Elena customizes every enzymatic polish, serum, and LED wavelength in real time. Please pause prescription retinoids and exfoliating acids 48 to 72 hours prior to your facial so your barrier stays calm and receptive.',
  },
  {
    id: 'faq-payments',
    category: 'Payments, Gift Cards & Hours',
    question: 'Which payment methods and gift cards do you accept?',
    answer:
      'In-salon we accept all major US credit and debit cards, Apple Pay, and Élora Gift Cards. For online apothecary orders, live checkout card processing requires Stripe configuration; physical and digital salon gift cards can be arranged directly through our Beverly Hills concierge.',
  },
  {
    id: 'faq-hours',
    category: 'Payments, Gift Cards & Hours',
    question: 'What are your salon hours and parking options?',
    answer:
      'We are open Tuesday through Friday 9:30 AM – 7:00 PM, Saturday 9:00 AM – 6:30 PM, and Sunday 10:00 AM – 5:00 PM. We are closed Mondays. Complimentary 2-hour municipal structure parking and valet options are available nearby—see our Location page for details.',
  },
];
