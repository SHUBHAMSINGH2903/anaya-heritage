export type ProductCategorySlug =
  | 'hand-knotted-rugs'
  | 'hand-tufted-rugs'
  | 'flat-weave-rugs'
  | 'wool-rugs'
  | 'jute-rugs'
  | 'cotton-rugs'
  | 'brass-decor'
  | 'marble-decor'
  | 'wooden-decor'
  | 'ceramic-decor';

export interface ProductCategory {
  slug: ProductCategorySlug;
  name: string;
  group: 'Rugs' | 'Décor';
  description: string;
  image: string;
}

export interface Product {
  slug: string;
  name: string;
  category: ProductCategorySlug;
  collection: string;
  material: string;
  style: string;
  origin: string;
  colors: string[];
  sizes: string[];
  description: string;
  story: string;
  craftTime: string;
  weave?: string;
  knotDensity?: string;
  pileHeight?: string;
  images: string[];
  badges?: string[];
  featured?: boolean;
}

export interface Collection {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  productSlugs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  cover: string;
  content: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  country: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  group?: string;
}

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}
