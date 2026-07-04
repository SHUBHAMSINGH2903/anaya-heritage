import type { Collection } from '@/types';

export const collections: Collection[] = [
  {
    slug: 'atelier-noir',
    name: 'Atelier Noir',
    tagline: 'Inky depths, gilded whispers.',
    description:
      'Our signature collection of low-pile hand-knotted and hand-tufted rugs in a moody palette of carbon, ebony, and antique gold — anchored by sculptural brass and Marquina marble accents.',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
    productSlugs: [
      'mirage-ivory-hand-knotted',
      'darbar-noir-hand-knotted',
      'orbis-tufted',
      'soumak-bronze',
      'highland-wool-charcoal',
    ],
  },
  {
    slug: 'maison-pastel',
    name: 'Maison Pastel',
    tagline: 'Soft daylight, sculpted by hand.',
    description:
      'A pastel atelier of viscose-and-wool tufting, painterly designs, and breathable everyday classics — light, romantic, and effortlessly liveable.',
    image:
      'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1600&q=80',
    productSlugs: [
      'aurelia-tufted',
      'verdure-tufted',
      'highland-wool-bone',
      'cotton-stripe-bone',
    ],
  },
  {
    slug: 'sutra',
    name: 'Sutra',
    tagline: 'Threads of travel, woven in wool.',
    description:
      'A tribute to nomadic craft — kilim, dhurrie, and tribal-influenced knotted pieces in plant-dyed hues that carry the patina of journeys.',
    image:
      'https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?auto=format&fit=crop&w=1600&q=80',
    productSlugs: ['safarnama-hand-knotted', 'kavi-kilim', 'panja-dhurrie'],
  },
  {
    slug: 'terra',
    name: 'Terra',
    tagline: 'Plant-based, grounded, eternal.',
    description:
      'Our most sustainable collection — Bengal jute, recycled chindi, and undyed cottons that anchor a room without burdening the planet.',
    image:
      'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1600&q=80',
    productSlugs: ['bengal-jute-braid', 'jute-herringbone', 'chindi-rose'],
  },
  {
    slug: 'maison-dor',
    name: 'Maison d’Or',
    tagline: 'Golden ateliers, ancient craft.',
    description:
      'Brass, brass, and more brass — cast, spun, hammered, and lacquered for the modern luxury home.',
    image:
      'https://images.unsplash.com/photo-1611967164521-abae8fba4668?auto=format&fit=crop&w=1600&q=80',
    productSlugs: ['moradabad-vase-aurum', 'brass-pendant-soleil'],
  },
  {
    slug: 'marmara',
    name: 'Marmara',
    tagline: 'Stone, polished by patience.',
    description:
      'Makrana white, Marquina noir, and green onyx — sculptural marble objects for tabletop, bath, and lifestyle.',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
    productSlugs: ['makrana-tray-luna', 'onyx-coaster-set', 'marble-vase-monolith'],
  },
  {
    slug: 'khanjar',
    name: 'Khanjar',
    tagline: 'Saharanpur, carved by hand.',
    description:
      'Sheesham, mango, and acacia carved into screens, bowls, and architectural details by the masters of Saharanpur.',
    image:
      'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1600&q=80',
    productSlugs: ['jali-panel-haveli', 'mango-bowl-archive', 'wood-candleholders-trio'],
  },
  {
    slug: 'mitti',
    name: 'Mitti',
    tagline: 'Earth, fire, and a steady hand.',
    description:
      'Khurja and Jaipur Blue ceramics alongside contemporary stoneware from a small Auroville studio.',
    image:
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1600&q=80',
    productSlugs: ['khurja-vase-cobalt', 'jaipur-blue-bowl', 'matte-stoneware-trio'],
  },
  {
    slug: 'hotel-or',
    name: 'Hôtel Or',
    tagline: 'For the world’s finest interiors.',
    description:
      'Our contract-grade hospitality programme — bespoke rugs, custom décor, and accelerated lead times for hotels, residences, and member clubs.',
    image:
      'https://images.unsplash.com/photo-1564540583246-934409427776?auto=format&fit=crop&w=1600&q=80',
    productSlugs: ['orbis-tufted', 'brass-bar-set', 'mirage-ivory-hand-knotted'],
  },
];

export const collectionMap = Object.fromEntries(
  collections.map((c) => [c.slug, c])
);
