import type { NavLink } from '@/types';

export const mainNav: NavLink[] = [
  {
    label: 'House',
    href: '/about',
    children: [
      { label: 'About', href: '/about' },
      { label: 'Factory', href: '/factory' },
      { label: 'Sustainability', href: '/sustainability' },
      { label: 'Journal', href: '/blog' },
    ],
  },
  {
    label: 'Collection',
    href: '/collections',
    children: [
      { label: 'All Collections', href: '/collections' },
      { label: 'Atelier Noir', href: '/collections#atelier-noir' },
      { label: 'Maison Pastel', href: '/collections#maison-pastel' },
      { label: 'Sutra', href: '/collections#sutra' },
      { label: 'Terra', href: '/collections#terra' },
      { label: 'Marmara', href: '/collections#marmara' },
    ],
  },
  {
    label: 'Products',
    href: '/products',
    children: [
      { label: 'All Products', href: '/products' },
      { label: 'Hand Knotted Rugs', href: '/products?category=hand-knotted-rugs' },
      { label: 'Hand Tufted Rugs', href: '/products?category=hand-tufted-rugs' },
      { label: 'Flat Weave Rugs', href: '/products?category=flat-weave-rugs' },
      { label: 'Wool Rugs', href: '/products?category=wool-rugs' },
      { label: 'Jute Rugs', href: '/products?category=jute-rugs' },
      { label: 'Cotton Rugs', href: '/products?category=cotton-rugs' },
      { label: 'Brass Décor', href: '/products?category=brass-decor' },
      { label: 'Marble Décor', href: '/products?category=marble-decor' },
      { label: 'Wooden Décor', href: '/products?category=wooden-decor' },
      { label: 'Ceramic Décor', href: '/products?category=ceramic-decor' },
    ],
  },
  {
    label: 'Services',
    href: '/private-label',
    children: [
      { label: 'Private Label', href: '/private-label' },
      { label: 'Hospitality', href: '/hospitality' },
      { label: 'Sourcing Services', href: '/sourcing-services' },
      { label: 'Request a Quote', href: '/request-quote' },
      { label: 'Download Catalogue', href: '/download-catalogue' },
    ],
  },
  { label: 'Contact', href: '/contact' },
];

export const footerNav = {
  House: [
    { label: 'About', href: '/about' },
    { label: 'Factory', href: '/factory' },
    { label: 'Sustainability', href: '/sustainability' },
    { label: 'Journal', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  Catalogue: [
    { label: 'All Products', href: '/products' },
    { label: 'Hand Knotted', href: '/products?category=hand-knotted-rugs' },
    { label: 'Hand Tufted', href: '/products?category=hand-tufted-rugs' },
    { label: 'Flat Weave', href: '/products?category=flat-weave-rugs' },
    { label: 'Décor', href: '/products?group=decor' },
    { label: 'Collections', href: '/collections' },
  ],
  Trade: [
    { label: 'Private Label', href: '/private-label' },
    { label: 'Hospitality', href: '/hospitality' },
    { label: 'Sourcing Services', href: '/sourcing-services' },
    { label: 'Request a Quote', href: '/request-quote' },
    { label: 'Download Catalogue', href: '/download-catalogue' },
  ],
};
