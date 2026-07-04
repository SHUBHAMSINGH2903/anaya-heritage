import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import PageHero from '@/components/ui/PageHero';
import ProductCard from '@/components/product/ProductCard';
import CallToAction from '@/components/sections/CallToAction';
import { collections } from '@/data/collections';
import { productMap } from '@/data/products';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Collections — Atelier Noir, Maison Pastel & More',
  description:
    'Discover the nine signature collections of Anaya Heritage — from Atelier Noir to Maison Pastel, Sutra, Terra, Marmara, and Hôtel Or.',
  path: '/collections',
});

export default function CollectionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Collections"
        title="Nine atelier collections, one curatorial voice."
        subtitle="Each collection is a study in one design philosophy — moody and gilded, painterly and pastel, plant-dyed and nomadic, contract-grade and hospitality-ready."
        image="https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=2200&q=85"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Collections' }]}
      />

      <section className="py-20 lg:py-28 bg-ivory">
        <Container>
          <div className="space-y-32">
            {collections.map((c, i) => {
              const items = c.productSlugs
                .map((s) => productMap[s])
                .filter(Boolean);
              const reversed = i % 2 === 1;
              return (
                <article id={c.slug} key={c.slug} className="scroll-mt-28">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-12">
                    <div
                      className={`lg:col-span-7 relative aspect-[4/3] overflow-hidden ${
                        reversed ? 'lg:order-2' : ''
                      }`}
                    >
                      <Image
                        src={c.image}
                        alt={c.name}
                        fill
                        sizes="(min-width: 1024px) 58vw, 100vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent" />
                    </div>
                    <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                      <div className="text-[11px] tracking-[0.4em] uppercase text-gold-600 mb-3">
                        Collection {String(i + 1).padStart(2, '0')}
                      </div>
                      <h2 className="h-section text-balance">{c.name}</h2>
                      <p className="mt-3 italic font-serif text-xl text-gradient-gold">
                        {c.tagline}
                      </p>
                      <p className="mt-6 text-[15px] text-charcoal/65 leading-relaxed">
                        {c.description}
                      </p>
                      <Link
                        href="/products"
                        className="inline-flex items-center gap-2 mt-8 text-[11px] tracking-[0.3em] uppercase text-charcoal hover:text-gold-600 transition-colors"
                      >
                        Explore the pieces <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>

                  {items.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
                      {items.slice(0, 4).map((p, idx) => (
                        <ProductCard key={p.slug} product={p} index={idx} />
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <CallToAction
        title="Want to see the collection in person?"
        subtitle="Trade-only lookbooks for each collection are available on request. We also dispatch full-size yarn samples and 24×24 inch strike-offs worldwide."
        primary={{ label: 'Download Lookbooks', href: '/download-catalogue' }}
        secondary={{ label: 'Talk to a Curator', href: '/contact' }}
      />
    </>
  );
}
