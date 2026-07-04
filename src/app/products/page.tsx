import type { Metadata } from 'next';
import { Suspense } from 'react';
import Container from '@/components/ui/Container';
import PageHero from '@/components/ui/PageHero';
import ProductsListing from './ProductsListing';
import CallToAction from '@/components/sections/CallToAction';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'All Products — Rugs & Décor Catalogue',
  description:
    'Browse Anaya Heritage&apos;s complete catalogue: hand-knotted, hand-tufted, flat-weave, wool, jute, and cotton rugs, alongside hand-crafted brass, marble, wooden, and ceramic décor.',
  path: '/products',
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="The Catalogue"
        title="Every loom, every kiln, every workshop — in one place."
        subtitle="Filter by craft, material, collection, or style. Each piece is available for direct trade, private-label, or fully bespoke commissions."
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=85"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Products' }]}
        height="sm"
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <Container>
          <Suspense fallback={<div className="py-24 text-center text-charcoal/40">Loading catalogue…</div>}>
            <ProductsListing />
          </Suspense>
        </Container>
      </section>

      <CallToAction
        title="Cannot find what you are looking for?"
        subtitle="Approximately 70% of our business is bespoke — share a moodboard, CAD, or photograph and our design studio will return a tech-pack within 7–10 business days."
        primary={{ label: 'Request a Quote', href: '/request-quote' }}
        secondary={{ label: 'Download Catalogue', href: '/download-catalogue' }}
      />
    </>
  );
}
