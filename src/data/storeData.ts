export const FREE_SHIPPING_THRESHOLD = 75;
export const PROMO_CODE = 'GLOW15';

export interface Product {
  id: string;
  name: string;
  tag: 'Best Seller' | 'New' | 'Award Winner';
  benefit: string;
  size: string;
  keyActives: string;
  priceUsd: number;
  oldPriceUsd: number;
  rating: string;
  reviewCount: number;
  image: string;
  imageAlt: string;
}

export const BEST_SELLERS: Product[] = [
  {
    id: 'vitamin-c-serum-15',
    name: 'Vitamin C Brightening Serum 15%',
    tag: 'Best Seller',
    benefit: 'Dark spots and dullness',
    size: '30 ml / 1.0 fl oz',
    keyActives: '15% L-Ascorbic Acid · Ferulic Acid · Vitamin E',
    priceUsd: 39,
    oldPriceUsd: 54,
    rating: '4.9',
    reviewCount: 2314,
    image: '/src/assets/images/lumiere_labeled_serum_1798249519132.jpg',
    imageAlt: 'LUMIÈRE Vitamin C Brightening Serum 15% amber glass dropper bottle on ivory travertine',
  },
  {
    id: 'gentle-foaming-cleanser',
    name: 'Gentle Foaming Cleanser',
    tag: 'New',
    benefit: 'Acne and oily skin',
    size: '150 ml / 5.0 fl oz',
    keyActives: '1% Salicylic Acid · Niacinamide · Ceramides',
    priceUsd: 24,
    oldPriceUsd: 32,
    rating: '4.8',
    reviewCount: 1876,
    image: '/src/assets/images/lumiere_labeled_cleanser_1798249519359.jpg',
    imageAlt: 'LUMIÈRE Gentle Foaming Cleanser frosted pump bottle on beige limestone',
  },
  {
    id: 'hydra-glow-moisturizer',
    name: 'Hydra Glow Moisturizer',
    tag: 'Award Winner',
    benefit: 'Deep hydration, even tone',
    size: '50 ml / 1.7 fl oz',
    keyActives: 'Multi-Weight Hyaluronic Acid · Squalane · Peptides',
    priceUsd: 44,
    oldPriceUsd: 59,
    rating: '4.9',
    reviewCount: 3102,
    image: '/src/assets/images/lumiere_labeled_moisturizer_1798249520172.jpg',
    imageAlt: 'LUMIÈRE Hydra Glow Moisturizer frosted glass jar with champagne gold lid and cream swatch',
  },
  {
    id: 'invisible-sunscreen-spf50',
    name: 'Invisible Sunscreen SPF 50',
    tag: 'Best Seller',
    benefit: 'No white cast, all skin tones',
    size: '50 ml / 1.7 fl oz',
    keyActives: 'Broad-Spectrum PA++++ · Panthenol · Centella',
    priceUsd: 29,
    oldPriceUsd: 38,
    rating: '5.0',
    reviewCount: 2540,
    image: '/src/assets/images/lumiere_labeled_sunscreen_1798249520008.jpg',
    imageAlt: 'LUMIÈRE Invisible Sunscreen SPF 50 matte ivory tube with clear gel swatch',
  },
];

export interface ResultCard {
  id: string;
  name: string;
  country: string;
  timeframe: string;
  quote: string;
  routine: string;
  image: string;
  imageAlt: string;
  metrics: { label: string; value: number }[];
}

export const RESULT_CARDS: ResultCard[] = [
  {
    id: 'sofia-spain',
    name: 'Sofia',
    country: 'Spain',
    timeframe: '4 Weeks',
    quote: 'My dark spots faded in 4 weeks',
    routine: 'Vitamin C 15% + Invisible SPF 50',
    image: '/src/assets/images/lumiere_result_sofia_1798247175937.jpg',
    imageAlt: 'Sofia from Spain smiling with radiant even-toned olive skin',
    metrics: [
      { label: 'Week 2 · Brighter tone', value: 64 },
      { label: 'Week 4 · Faded spots', value: 94 },
    ],
  },
  {
    id: 'amara-uk',
    name: 'Amara',
    country: 'United Kingdom',
    timeframe: '3 Weeks',
    quote: 'Zero white cast and calmer breakouts',
    routine: 'Gentle Cleanser + Invisible SPF 50',
    image: '/src/assets/images/lumiere_result_amara_1798247175893.jpg',
    imageAlt: 'Amara from the United Kingdom smiling with smooth glowing deep brown skin',
    metrics: [
      { label: 'Week 2 · Less oil & redness', value: 68 },
      { label: 'Week 3 · Clearer pores', value: 92 },
    ],
  },
  {
    id: 'emily-us',
    name: 'Emily',
    country: 'United States',
    timeframe: '4 Weeks',
    quote: 'Plump, glass-smooth hydration all day',
    routine: 'Hydra Glow Moisturizer + Vitamin C 15%',
    image: '/src/assets/images/lumiere_result_emily_1798247176784.jpg',
    imageAlt: 'Emily from the United States smiling with calm luminous fair skin',
    metrics: [
      { label: 'Week 2 · Stronger barrier', value: 72 },
      { label: 'Week 4 · Even radiance', value: 96 },
    ],
  },
];

export interface ReviewItem {
  id: string;
  name: string;
  country: string;
  product: string;
  quote: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-claire',
    name: 'Claire M.',
    country: 'France',
    product: 'Hydra Glow Moisturizer',
    quote:
      'I have sensitive, reactive skin and usually dread trying new creams. Hydra Glow sinks in immediately with a quiet satin finish and calmed my winter flaking inside five days. Already on my third jar.',
  },
  {
    id: 'rev-nadia',
    name: 'Nadia K.',
    country: 'South Africa',
    product: 'Invisible Sunscreen SPF 50',
    quote:
      'The first SPF 50 I actually look forward to wearing every single morning. Zero chalky residue on deeper skin tones, no stinging around the eyes, and shipping arrived neatly sealed in four days.',
  },
  {
    id: 'rev-hannah',
    name: 'Hannah R.',
    country: 'Canada',
    product: 'Vitamin C Brightening Serum 15%',
    quote:
      'My post-blemish marks were stubborn for months. After four consistent weeks of pairing the 15% Vitamin C with sunscreen, my complexion looks noticeably more even—even without foundation.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  hasQuizLink?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is it safe for sensitive skin?',
    answer:
      'Yes. Every LUMIÈRE formula is dermatologist-tested, fragrance-free, pH-balanced, and formulated without harsh drying alcohols, parabens, or hydroquinone. If your skin is extra reactive, introduce one active at a time and patch-test behind the ear first.',
  },
  {
    question: 'How long is shipping?',
    answer:
      'Orders ship worldwide via tracked express courier within 24 hours on business days. Typical delivery takes 3–5 business days across Europe, North America, the UK, and major international hubs. Shipping is free on all orders over $75.',
  },
  {
    question: 'What is your return policy?',
    answer:
      'We stand behind every bottle with a 30-day money-back guarantee. If you are not completely happy with your visible results, reach out within 30 days of delivery for a straightforward full refund—no complicated hoops.',
  },
  {
    question: 'Are your products vegan?',
    answer:
      'Yes. 100% of our lineup is vegan and cruelty-free, formulated with plant-derived and bio-identical clinical actives and never tested on animals.',
  },
  {
    question: 'Which product is right for my skin type?',
    answer:
      'Dark spots and dullness respond best to Vitamin C Brightening Serum 15%. Oily or breakout-prone skin loves the Gentle Foaming Cleanser. Dry or dehydrated skin thrives on Hydra Glow Moisturizer—and every routine benefits from Invisible Sunscreen SPF 50.',
    hasQuizLink: true,
  },
];

export function formatUsd(amount: number): string {
  return `$${amount.toFixed(amount % 1 === 0 ? 0 : 2)}`;
}
