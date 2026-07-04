import type { Metadata } from 'next';

export const siteConfig = {
  name: 'Anaya Heritage',
  tagline: 'Handwoven Heritage. Curated for the World.',
  description:
    'Anaya Heritage is a luxury Indian export house crafting hand-knotted rugs, hand-tufted rugs, flat weaves, and handcrafted brass, marble, wood and ceramic décor for premium retailers, designers, and hospitality groups worldwide.',
  url: 'https://www.anayaheritage.com',
  ogImage:
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
  twitter: '@anayaheritage',
  keywords: [
    'handmade rugs',
    'hand knotted rugs',
    'hand tufted rugs',
    'luxury rugs India',
    'B2B rug exporter',
    'private label rugs',
    'hospitality rugs',
    'handcrafted home décor',
    'brass décor',
    'marble décor',
    'wooden décor',
    'ceramic décor',
    'India export house',
    'sustainable rugs',
    'wholesale rugs',
  ],
};

interface SeoProps {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path = '/',
  image,
  keywords,
  noIndex,
}: SeoProps): Metadata {
  const fullTitle =
    title === siteConfig.name ? title : `${title} | ${siteConfig.name}`;
  const desc = description ?? siteConfig.description;
  const url = `${siteConfig.url}${path}`;
  const ogImage = image ?? siteConfig.ogImage;

  return {
    title: fullTitle,
    description: desc,
    keywords: keywords ?? siteConfig.keywords,
    metadataBase: new URL(siteConfig.url),
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: 'website',
      url,
      title: fullTitle,
      description: desc,
      siteName: siteConfig.name,
      images: [
        {
          url: ogImage,
          width: 1600,
          height: 900,
          alt: fullTitle,
        },
      ],
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: desc,
      images: [ogImage],
      creator: siteConfig.twitter,
    },
    icons: {
      icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    },
    manifest: '/site.webmanifest',
  };
}
