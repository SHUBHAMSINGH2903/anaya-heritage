import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import StorySection from '@/components/sections/StorySection';
import CategoryGrid from '@/components/sections/CategoryGrid';
import FeaturedProducts from '@/components/sections/FeaturedProducts';
import ServicesShowcase from '@/components/sections/ServicesShowcase';
import ProcessSection from '@/components/sections/ProcessSection';
import Testimonials from '@/components/sections/Testimonials';
import FAQ from '@/components/sections/FAQ';
import Newsletter from '@/components/sections/Newsletter';
import InstagramFeed from '@/components/sections/Instagram';
import CallToAction from '@/components/sections/CallToAction';
import Marquee from '@/components/sections/Marquee';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Luxury Handmade Rugs & Décor — Indian Export House',
  description:
    'Anaya Heritage is a luxury Indian export house — 38 years, 64 countries, 1,200+ artisans. Hand-knotted, hand-tufted, flat-weave rugs and handcrafted brass, marble, wood and ceramic décor for the world&apos;s finest retailers, designers, and hospitality groups.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <StorySection />
      <CategoryGrid />
      <FeaturedProducts />
      <ServicesShowcase />
      <ProcessSection />
      <Testimonials />
      <FAQ limit={5} />
      <InstagramFeed />
      <CallToAction
        title="Begin a project with Anaya Heritage."
        subtitle="From single hand-knotted heirlooms to 1,300-piece hospitality consignments — our trade desk replies within four working hours."
      />
      <Newsletter />
    </>
  );
}
