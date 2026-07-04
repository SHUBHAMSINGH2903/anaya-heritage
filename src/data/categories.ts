import type { ProductCategory } from '@/types';

export const categories: ProductCategory[] = [
  {
    slug: 'hand-knotted-rugs',
    name: 'Hand Knotted Rugs',
    group: 'Rugs',
    description:
      'Traditional Persian, Tibetan, and Indo-Nepali knotting techniques on vertical looms. Each rug carries 80–400 KPSI of patient, single-knot artistry — the pinnacle of carpet craftsmanship.',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
  },
  {
    slug: 'hand-tufted-rugs',
    name: 'Hand Tufted Rugs',
    group: 'Rugs',
    description:
      'Designer-led tufting with New Zealand wool and viscose blends. Plush textures, sculpted reliefs, and custom designs at scale — ideal for residential and contract projects.',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80',
  },
  {
    slug: 'flat-weave-rugs',
    name: 'Flat Weave Rugs',
    group: 'Rugs',
    description:
      'Reversible kilims, dhurries, and soumaks woven on traditional handlooms. Lightweight, breathable, and graphic — a quiet statement of artisanship.',
    image:
      'https://images.unsplash.com/photo-1581922814484-0b48460b7010?auto=format&fit=crop&w=1400&q=80',
  },
  {
    slug: 'wool-rugs',
    name: 'Wool Rugs',
    group: 'Rugs',
    description:
      'Highland wool sourced from Bikaner and Bhadohi flocks — naturally lustrous, springy underfoot, and engineered to last generations.',
    image:
      'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1400&q=80',
  },
  {
    slug: 'jute-rugs',
    name: 'Jute Rugs',
    group: 'Rugs',
    description:
      'Sustainable Bengal jute hand-loomed into chunky braids, herringbones, and tonal stripes. Earthy, biodegradable, and effortlessly contemporary.',
    image:
      'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1400&q=80',
  },
  {
    slug: 'cotton-rugs',
    name: 'Cotton Rugs',
    group: 'Rugs',
    description:
      'Soft, washable hand-woven cotton in dhurrie, panja, and chindi techniques. Vibrant or pared-back palettes that travel beautifully.',
    image:
      'https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?auto=format&fit=crop&w=1400&q=80',
  },
  {
    slug: 'brass-decor',
    name: 'Brass Décor',
    group: 'Décor',
    description:
      'Lost-wax cast and hand-spun brass objects from Moradabad — vessels, lighting, mirrors, and bar accessories with mirror, antique, and patinated finishes.',
    image:
      'https://images.unsplash.com/photo-1611967164521-abae8fba4668?auto=format&fit=crop&w=1400&q=80',
  },
  {
    slug: 'marble-decor',
    name: 'Marble Décor',
    group: 'Décor',
    description:
      'Hand-carved Makrana and green onyx accessories — coasters, trays, vases, side tables — finished by master craftsmen in Rajasthan.',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80',
  },
  {
    slug: 'wooden-decor',
    name: 'Wooden Décor',
    group: 'Décor',
    description:
      'Saharanpur-carved mango, sheesham, and acacia: jali panels, sculptural bowls, candleholders, and bespoke screens.',
    image:
      'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1400&q=80',
  },
  {
    slug: 'ceramic-decor',
    name: 'Ceramic Décor',
    group: 'Décor',
    description:
      'Khurja and Jaipur Blue Pottery — wheel-thrown ceramics with hand-painted motifs, reactive glazes, and matte-stoneware finishes.',
    image:
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1400&q=80',
  },
];

export const categoryMap = Object.fromEntries(
  categories.map((c) => [c.slug, c])
) as Record<ProductCategory['slug'], ProductCategory>;
