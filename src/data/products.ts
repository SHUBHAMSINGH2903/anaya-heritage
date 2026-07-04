import type { Product } from '@/types';

export const products: Product[] = [
  // HAND KNOTTED RUGS
  {
    slug: 'mirage-ivory-hand-knotted',
    name: 'Mirage Ivory',
    category: 'hand-knotted-rugs',
    collection: 'Atelier Noir',
    material: 'Highland Wool & Bamboo Silk',
    style: 'Contemporary',
    origin: 'Bhadohi, Uttar Pradesh',
    colors: ['Ivory', 'Antique Gold', 'Mist'],
    sizes: ['8 x 10 ft', '9 x 12 ft', '10 x 14 ft', 'Bespoke'],
    description:
      'A whisper of gold drifts through a snow-white ground in this 180 KPSI hand-knotted heirloom.',
    story:
      'Mirage Ivory begins with hand-spun Bikaneri wool and bamboo silk highlights. Twelve weavers spent eleven months at a single vertical loom, tying nearly two million Persian knots to render the design’s subtle gradient.',
    craftTime: '11 months',
    weave: 'Persian knot, vertical loom',
    knotDensity: '180 KPSI',
    pileHeight: '8 mm',
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1583845112203-29329902332e?auto=format&fit=crop&w=1400&q=80',
    ],
    badges: ['Heirloom', 'GoodWeave Certified'],
    featured: true,
  },
  {
    slug: 'darbar-noir-hand-knotted',
    name: 'Darbar Noir',
    category: 'hand-knotted-rugs',
    collection: 'Atelier Noir',
    material: 'Tibetan Wool & Mulberry Silk',
    style: 'Classical Revival',
    origin: 'Jaipur, Rajasthan',
    colors: ['Charcoal', 'Old Gold', 'Bone'],
    sizes: ['6 x 9 ft', '8 x 10 ft', '9 x 12 ft'],
    description:
      'A regal medallion in burnished gold floats over a deep noir ground.',
    story:
      'Inspired by 18th-century Mughal court carpets in the V&A archive, Darbar Noir reimagines a classical medallion through a modern, low-pile silhouette.',
    craftTime: '9 months',
    weave: 'Tibetan senneh knot',
    knotDensity: '150 KPSI',
    pileHeight: '7 mm',
    images: [
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1576020799627-aeac74d58e8e?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1591105575633-922c8897af9a?auto=format&fit=crop&w=1400&q=80',
    ],
    badges: ['Heirloom'],
    featured: true,
  },
  {
    slug: 'safarnama-hand-knotted',
    name: 'Safarnama',
    category: 'hand-knotted-rugs',
    collection: 'Sutra',
    material: 'Highland Wool',
    style: 'Tribal Contemporary',
    origin: 'Bhadohi, Uttar Pradesh',
    colors: ['Saffron', 'Indigo', 'Ecru'],
    sizes: ['5 x 7 ft', '6 x 9 ft', '8 x 10 ft'],
    description:
      'Hand-knotted tribal motifs rendered in plant-dyed wool — a journey in pattern.',
    story:
      'A modern travelogue of nomadic motifs, dyed with madder root, walnut hulls, and pomegranate skins.',
    craftTime: '7 months',
    weave: 'Persian knot',
    knotDensity: '120 KPSI',
    pileHeight: '10 mm',
    images: [
      'https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1601925268450-3da3a3148b35?auto=format&fit=crop&w=1400&q=80',
    ],
  },

  // HAND TUFTED
  {
    slug: 'aurelia-tufted',
    name: 'Aurelia',
    category: 'hand-tufted-rugs',
    collection: 'Maison Pastel',
    material: 'New Zealand Wool & Viscose',
    style: 'Modern Abstract',
    origin: 'Panipat, Haryana',
    colors: ['Champagne', 'Blush', 'Antique Gold'],
    sizes: ['5 x 8 ft', '8 x 10 ft', '9 x 12 ft', 'Custom'],
    description:
      'Liquid brushstrokes in viscose catch light against a wool-deep matte ground.',
    story:
      'Tufted at 1900 GSM with a sculpted carving line that follows each gestural mark.',
    craftTime: '10 weeks',
    weave: 'Hand-tufted, cotton primary',
    knotDensity: '—',
    pileHeight: '14 mm',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1400&q=80',
    ],
    badges: ['Designer’s Choice'],
    featured: true,
  },
  {
    slug: 'orbis-tufted',
    name: 'Orbis',
    category: 'hand-tufted-rugs',
    collection: 'Atelier Noir',
    material: 'New Zealand Wool',
    style: 'Geometric',
    origin: 'Panipat, Haryana',
    colors: ['Carbon', 'Bone'],
    sizes: ['6 x 9 ft', '8 x 10 ft', '9 x 12 ft'],
    description:
      'Concentric circles in carved relief — a graphic anchor for minimalist interiors.',
    story:
      'A clean, contract-friendly tufted rug with reinforced backing for high-traffic environments.',
    craftTime: '8 weeks',
    weave: 'Hand-tufted',
    pileHeight: '12 mm',
    images: [
      'https://images.unsplash.com/photo-1581922814484-0b48460b7010?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1556909211-d5b0c5b27a3e?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  {
    slug: 'verdure-tufted',
    name: 'Verdure',
    category: 'hand-tufted-rugs',
    collection: 'Maison Pastel',
    material: 'Wool & Viscose',
    style: 'Botanical',
    origin: 'Bhadohi, Uttar Pradesh',
    colors: ['Sage', 'Ivory', 'Old Gold'],
    sizes: ['5 x 8 ft', '8 x 10 ft', '9 x 12 ft'],
    description:
      'A trellis of botanical silhouettes carved into a calm sage ground.',
    story:
      'Inspired by Mughal pietra dura gardens, redrawn for contemporary residences.',
    craftTime: '10 weeks',
    weave: 'Hand-tufted',
    pileHeight: '13 mm',
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1400&q=80',
    ],
  },

  // FLAT WEAVE
  {
    slug: 'kavi-kilim',
    name: 'Kavi Kilim',
    category: 'flat-weave-rugs',
    collection: 'Sutra',
    material: 'Hand-spun Wool',
    style: 'Tribal',
    origin: 'Bikaner, Rajasthan',
    colors: ['Terracotta', 'Bone', 'Charcoal'],
    sizes: ['4 x 6 ft', '5 x 8 ft', '8 x 10 ft'],
    description:
      'A reversible kilim woven on traditional pit looms with hand-spun wool.',
    story:
      'Each Kavi Kilim is woven slowly, with motifs passed from one weaver generation to the next.',
    craftTime: '5 weeks',
    weave: 'Flat-weave kilim',
    pileHeight: '4 mm',
    images: [
      'https://images.unsplash.com/photo-1581922814484-0b48460b7010?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?auto=format&fit=crop&w=1400&q=80',
    ],
    featured: true,
  },
  {
    slug: 'panja-dhurrie',
    name: 'Panja Dhurrie',
    category: 'flat-weave-rugs',
    collection: 'Sutra',
    material: 'Cotton',
    style: 'Graphic',
    origin: 'Warangal, Telangana',
    colors: ['Indigo', 'Bone'],
    sizes: ['4 x 6 ft', '5 x 8 ft'],
    description:
      'Punja-woven cotton dhurries in clean indigo stripes — a graphic everyday classic.',
    story:
      'Woven with claw-like panja tools to achieve a tight, reversible weave that wears beautifully.',
    craftTime: '3 weeks',
    weave: 'Panja flat-weave',
    pileHeight: '3 mm',
    images: [
      'https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  {
    slug: 'soumak-bronze',
    name: 'Soumak Bronze',
    category: 'flat-weave-rugs',
    collection: 'Atelier Noir',
    material: 'Wool & Jute',
    style: 'Textural',
    origin: 'Bhadohi, Uttar Pradesh',
    colors: ['Bronze', 'Stone'],
    sizes: ['6 x 9 ft', '8 x 10 ft'],
    description:
      'A textural soumak weave with a low, sculptural surface and quiet sheen.',
    story:
      'A modern soumak with a wool–jute warp blend that combines softness and structure.',
    craftTime: '6 weeks',
    weave: 'Soumak flat-weave',
    pileHeight: '5 mm',
    images: [
      'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1400&q=80',
    ],
  },

  // WOOL
  {
    slug: 'highland-wool-bone',
    name: 'Highland Bone',
    category: 'wool-rugs',
    collection: 'Maison Pastel',
    material: '100% Highland Wool',
    style: 'Solid Texture',
    origin: 'Bhadohi, Uttar Pradesh',
    colors: ['Bone'],
    sizes: ['6 x 9 ft', '8 x 10 ft', '9 x 12 ft', 'Custom'],
    description:
      'A pure wool solid with a hand-loomed loop pile — the perfect quiet ground.',
    story:
      'Subtle slubs and natural variations celebrate the wool fibre — never machine-uniform.',
    craftTime: '6 weeks',
    weave: 'Hand-loomed loop',
    pileHeight: '11 mm',
    images: [
      'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  {
    slug: 'highland-wool-charcoal',
    name: 'Highland Charcoal',
    category: 'wool-rugs',
    collection: 'Atelier Noir',
    material: '100% Highland Wool',
    style: 'Solid Texture',
    origin: 'Bhadohi, Uttar Pradesh',
    colors: ['Charcoal'],
    sizes: ['6 x 9 ft', '8 x 10 ft', '9 x 12 ft'],
    description:
      'Inky, mineral charcoal in a deep-pile hand-loomed wool.',
    story:
      'The same Bhadohi mill that wove our Highland Bone, dyed in low-impact charcoal.',
    craftTime: '6 weeks',
    weave: 'Hand-loomed loop',
    pileHeight: '11 mm',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    ],
  },

  // JUTE
  {
    slug: 'bengal-jute-braid',
    name: 'Bengal Braid',
    category: 'jute-rugs',
    collection: 'Terra',
    material: 'Bengal Jute',
    style: 'Natural Texture',
    origin: 'Murshidabad, West Bengal',
    colors: ['Natural'],
    sizes: ['5 x 8 ft', '8 x 10 ft', '9 x 12 ft'],
    description:
      'Chunky hand-braided jute — earthy, durable, infinitely biodegradable.',
    story:
      'Spun and braided in Murshidabad; the jute travels less than 200 km from field to loom.',
    craftTime: '4 weeks',
    weave: 'Hand-braided',
    pileHeight: '10 mm',
    images: [
      'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1400&q=80',
    ],
    badges: ['Plant-Based'],
    featured: true,
  },
  {
    slug: 'jute-herringbone',
    name: 'Jute Herringbone',
    category: 'jute-rugs',
    collection: 'Terra',
    material: 'Bengal Jute',
    style: 'Pattern Weave',
    origin: 'Murshidabad, West Bengal',
    colors: ['Natural', 'Sand'],
    sizes: ['5 x 8 ft', '8 x 10 ft'],
    description:
      'A classic herringbone woven in tonal jute — a quiet, contemporary natural.',
    story:
      'A close-up study in pattern from natural jute fibres alone.',
    craftTime: '4 weeks',
    weave: 'Flat herringbone',
    pileHeight: '6 mm',
    images: [
      'https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?auto=format&fit=crop&w=1400&q=80',
    ],
  },

  // COTTON
  {
    slug: 'chindi-rose',
    name: 'Chindi Rose',
    category: 'cotton-rugs',
    collection: 'Terra',
    material: 'Recycled Cotton',
    style: 'Recycled Weave',
    origin: 'Panipat, Haryana',
    colors: ['Blush', 'Bone'],
    sizes: ['4 x 6 ft', '5 x 8 ft'],
    description:
      'Soft, washable chindi rug woven from textile off-cuts — a circular classic.',
    story:
      'Made entirely from rescued fabric off-cuts that would otherwise be landfilled.',
    craftTime: '2 weeks',
    weave: 'Chindi flat-weave',
    pileHeight: '4 mm',
    images: [
      'https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?auto=format&fit=crop&w=1400&q=80',
    ],
    badges: ['Recycled'],
  },
  {
    slug: 'cotton-stripe-bone',
    name: 'Bone Stripe',
    category: 'cotton-rugs',
    collection: 'Maison Pastel',
    material: '100% Cotton',
    style: 'Graphic Stripe',
    origin: 'Warangal, Telangana',
    colors: ['Bone', 'Charcoal'],
    sizes: ['4 x 6 ft', '5 x 8 ft'],
    description:
      'Pencil-thin stripes on a washable cotton ground — a versatile everyday piece.',
    story:
      'Woven on traditional punja looms by women’s co-operatives in Warangal.',
    craftTime: '2 weeks',
    weave: 'Flat-weave',
    pileHeight: '3 mm',
    images: [
      'https://images.unsplash.com/photo-1581922814484-0b48460b7010?auto=format&fit=crop&w=1400&q=80',
    ],
  },

  // BRASS DECOR
  {
    slug: 'moradabad-vase-aurum',
    name: 'Aurum Vase',
    category: 'brass-decor',
    collection: 'Maison d’Or',
    material: 'Cast Brass, Antique Finish',
    style: 'Sculptural',
    origin: 'Moradabad, Uttar Pradesh',
    colors: ['Antique Gold'],
    sizes: ['H 28 cm', 'H 42 cm', 'H 58 cm'],
    description:
      'A sculptural cast-brass vase with hand-rubbed antique patina.',
    story:
      'Lost-wax cast in Moradabad and hand-finished in a 14-step polishing process.',
    craftTime: '3 weeks',
    images: [
      'https://images.unsplash.com/photo-1611967164521-abae8fba4668?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1602872030490-4a484a7b3ba6?auto=format&fit=crop&w=1400&q=80',
    ],
    featured: true,
  },
  {
    slug: 'brass-pendant-soleil',
    name: 'Soleil Pendant',
    category: 'brass-decor',
    collection: 'Maison d’Or',
    material: 'Spun Brass, Polished',
    style: 'Lighting',
    origin: 'Moradabad, Uttar Pradesh',
    colors: ['Polished Gold'],
    sizes: ['Ø 40 cm', 'Ø 60 cm', 'Ø 80 cm'],
    description:
      'A hand-spun brass pendant disc that radiates like a still sun.',
    story:
      'Each disc is spun in a single piece from sheet brass — no seams, no welding.',
    craftTime: '2 weeks',
    images: [
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  {
    slug: 'brass-bar-set',
    name: 'Maître Bar Set',
    category: 'brass-decor',
    collection: 'Hôtel Or',
    material: 'Brass with Walnut',
    style: 'Hospitality',
    origin: 'Moradabad, Uttar Pradesh',
    colors: ['Brushed Gold'],
    sizes: ['Set of 6'],
    description:
      'A brushed brass bar set — shaker, jigger, strainer, muddler, spoon, tongs.',
    story:
      'Designed for boutique hotels and member clubs; engravable on request.',
    craftTime: '4 weeks',
    images: [
      'https://images.unsplash.com/photo-1611967164521-abae8fba4668?auto=format&fit=crop&w=1400&q=80',
    ],
    badges: ['Hospitality'],
  },

  // MARBLE
  {
    slug: 'makrana-tray-luna',
    name: 'Luna Tray',
    category: 'marble-decor',
    collection: 'Marmara',
    material: 'Makrana White Marble',
    style: 'Tabletop',
    origin: 'Makrana, Rajasthan',
    colors: ['Ivory White'],
    sizes: ['Ø 28 cm', 'Ø 38 cm'],
    description:
      'A circular tray hand-carved from a single Makrana marble block.',
    story:
      'Each Luna Tray is bevelled by hand at the edge in the Makrana traditions of the Taj Mahal artisans.',
    craftTime: '2 weeks',
    images: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80',
    ],
    featured: true,
  },
  {
    slug: 'onyx-coaster-set',
    name: 'Verde Onyx Coasters',
    category: 'marble-decor',
    collection: 'Marmara',
    material: 'Green Onyx',
    style: 'Tabletop',
    origin: 'Udaipur, Rajasthan',
    colors: ['Forest Green'],
    sizes: ['Set of 6'],
    description:
      'Glowing green onyx coasters bevelled by hand, each one unique.',
    story:
      'Sliced from a single onyx block so the veining flows from one coaster to the next.',
    craftTime: '1 week',
    images: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  {
    slug: 'marble-vase-monolith',
    name: 'Monolith Vase',
    category: 'marble-decor',
    collection: 'Marmara',
    material: 'Black Marquina Marble',
    style: 'Sculptural',
    origin: 'Udaipur, Rajasthan',
    colors: ['Noir'],
    sizes: ['H 30 cm', 'H 45 cm'],
    description:
      'A heavy, architectural vase carved from a single block of Marquina.',
    story:
      'Honed to a satin finish that lets the white veining draw its own composition.',
    craftTime: '3 weeks',
    images: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80',
    ],
  },

  // WOODEN
  {
    slug: 'jali-panel-haveli',
    name: 'Haveli Jali Panel',
    category: 'wooden-decor',
    collection: 'Khanjar',
    material: 'Hand-carved Sheesham',
    style: 'Architectural',
    origin: 'Saharanpur, Uttar Pradesh',
    colors: ['Walnut'],
    sizes: ['120 x 240 cm', 'Bespoke'],
    description:
      'A hand-carved jali screen, reinterpreted from Rajput haveli architecture.',
    story:
      'Each panel is freehand-carved by Saharanpur master carvers over six weeks.',
    craftTime: '6 weeks',
    images: [
      'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1400&q=80',
    ],
    badges: ['Architectural'],
    featured: true,
  },
  {
    slug: 'mango-bowl-archive',
    name: 'Archive Bowl',
    category: 'wooden-decor',
    collection: 'Khanjar',
    material: 'Mango Wood',
    style: 'Tabletop',
    origin: 'Saharanpur, Uttar Pradesh',
    colors: ['Natural', 'Ebonised'],
    sizes: ['Ø 32 cm', 'Ø 46 cm'],
    description:
      'A turned mango-wood bowl with a soft hand-rubbed wax finish.',
    story:
      'Turned in a single piece on a hand lathe, then finished with food-safe carnauba wax.',
    craftTime: '2 weeks',
    images: [
      'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  {
    slug: 'wood-candleholders-trio',
    name: 'Acacia Candleholders',
    category: 'wooden-decor',
    collection: 'Khanjar',
    material: 'Acacia Wood',
    style: 'Tabletop',
    origin: 'Jodhpur, Rajasthan',
    colors: ['Natural'],
    sizes: ['Set of 3'],
    description:
      'A trio of hand-turned candleholders with subtle grain variation.',
    story:
      'Crafted from FSC-certified acacia by a Jodhpur turning workshop.',
    craftTime: '1 week',
    images: [
      'https://images.unsplash.com/photo-1556909211-d5b0c5b27a3e?auto=format&fit=crop&w=1400&q=80',
    ],
  },

  // CERAMIC
  {
    slug: 'khurja-vase-cobalt',
    name: 'Khurja Cobalt Vase',
    category: 'ceramic-decor',
    collection: 'Mitti',
    material: 'Stoneware, Hand-painted',
    style: 'Folk Heritage',
    origin: 'Khurja, Uttar Pradesh',
    colors: ['Cobalt', 'Bone'],
    sizes: ['H 22 cm', 'H 36 cm'],
    description:
      'A wheel-thrown stoneware vase with hand-painted cobalt motifs.',
    story:
      'Khurja artisans have practiced this technique since the 14th century — each pot is painted entirely freehand.',
    craftTime: '2 weeks',
    images: [
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1400&q=80',
    ],
    featured: true,
  },
  {
    slug: 'jaipur-blue-bowl',
    name: 'Jaipur Blue Bowl',
    category: 'ceramic-decor',
    collection: 'Mitti',
    material: 'Quartz Composite',
    style: 'Folk Heritage',
    origin: 'Jaipur, Rajasthan',
    colors: ['Royal Blue', 'Bone'],
    sizes: ['Ø 22 cm', 'Ø 32 cm'],
    description:
      'The signature Jaipur blue — a low-fire quartz ceramic with cobalt motifs.',
    story:
      'A traditional Jaipur Blue Pottery piece — quartz, glass, and Multani mitti are blended, never thrown on a wheel.',
    craftTime: '3 weeks',
    images: [
      'https://images.unsplash.com/photo-1611329857570-f9c69f4cefef?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  {
    slug: 'matte-stoneware-trio',
    name: 'Matte Stoneware Trio',
    category: 'ceramic-decor',
    collection: 'Mitti',
    material: 'Stoneware',
    style: 'Contemporary',
    origin: 'Auroville, Tamil Nadu',
    colors: ['Bone', 'Sand', 'Stone'],
    sizes: ['Set of 3'],
    description:
      'A sculptural trio of matte stoneware vessels in a tonal palette.',
    story:
      'Thrown and reduction-fired by a small Auroville studio that pioneers low-impact glazes.',
    craftTime: '4 weeks',
    images: [
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1400&q=80',
    ],
  },
];

export const productMap = Object.fromEntries(
  products.map((p) => [p.slug, p])
);

export const featuredProducts = products.filter((p) => p.featured);
