import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/floating/WhatsAppButton';
import ScrollToTop from '@/components/floating/ScrollToTop';
import { buildMetadata, siteConfig } from '@/lib/seo';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = buildMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: '/',
});

export const viewport: Viewport = {
  themeColor: '#c9a04a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: siteConfig.name,
              url: siteConfig.url,
              logo: `${siteConfig.url}/logo.svg`,
              sameAs: [
                'https://www.instagram.com/anayaheritage',
                'https://www.linkedin.com/company/anaya-heritage',
              ],
              contactPoint: [
                {
                  '@type': 'ContactPoint',
                  telephone: '+91 542 250 3318',
                  contactType: 'sales',
                  areaServed: ['IN', 'GB', 'EU', 'US', 'AE'],
                  availableLanguage: ['English', 'Hindi'],
                },
              ],
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Anaya House, GT Road',
                addressLocality: 'Bhadohi',
                postalCode: '221401',
                addressRegion: 'Uttar Pradesh',
                addressCountry: 'IN',
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-ivory text-charcoal antialiased">
        <Header />
        <main id="main" className="relative">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <ScrollToTop />
      </body>
    </html>
  );
}
