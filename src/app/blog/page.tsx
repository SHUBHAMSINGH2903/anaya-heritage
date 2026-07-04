import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Clock } from 'lucide-react';
import Container from '@/components/ui/Container';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import Newsletter from '@/components/sections/Newsletter';
import { blogPosts } from '@/data/blog';
import { buildMetadata } from '@/lib/seo';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = buildMetadata({
  title: 'Journal — Stories from the Atelier',
  description:
    'Behind-the-loom journals on craft, sustainability, heritage, and the trade — written by the Anaya Heritage editorial team.',
  path: '/blog',
});

export default function BlogPage() {
  const [feature, ...rest] = blogPosts;
  return (
    <>
      <PageHero
        eyebrow="The Journal"
        title="Stories from the looms, the kilns, and the kitchens."
        subtitle="A slow journal on craft, sustainability, trade, and the heritage of Indian making."
        image="https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=2200&q=85"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Journal' }]}
        height="sm"
      />

      {/* Featured */}
      <section className="py-20 lg:py-28 bg-ivory">
        <Container>
          <Link
            href={`/blog/${feature.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
          >
            <div className="lg:col-span-7 relative aspect-[5/4] overflow-hidden">
              <Image
                src={feature.cover}
                alt={feature.title}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-[1500ms] ease-luxe group-hover:scale-105"
              />
            </div>
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4 text-[11px] tracking-[0.3em] uppercase text-gold-600 mb-4">
                <span>Featured</span>
                <span className="h-px w-8 bg-gold/40" />
                <span>{feature.category}</span>
              </div>
              <h2 className="h-section text-balance group-hover:text-gold-700 transition-colors">
                {feature.title}
              </h2>
              <p className="mt-5 text-[15px] text-charcoal/65 leading-relaxed">
                {feature.excerpt}
              </p>
              <div className="mt-8 flex items-center gap-6 text-[11px] tracking-[0.25em] uppercase text-charcoal/55">
                <span>{formatDate(feature.date)}</span>
                <span className="flex items-center gap-1.5">
                  <Clock size={11} /> {feature.readTime}
                </span>
              </div>
              <div className="mt-8 inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-charcoal group-hover:text-gold-600 transition-colors">
                Read journal <ArrowUpRight size={14} />
              </div>
            </div>
          </Link>
        </Container>
      </section>

      {/* Grid */}
      <section className="py-20 lg:py-28 bg-ivory-100">
        <Container>
          <SectionHeading
            eyebrow="All Journals"
            title="From the archives."
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {rest.map((b) => (
              <article key={b.slug}>
                <Link
                  href={`/blog/${b.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/3] overflow-hidden mb-5 bg-beige-50">
                    <Image
                      src={b.cover}
                      alt={b.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition-transform duration-[1500ms] ease-luxe group-hover:scale-110"
                    />
                  </div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-gold-600 mb-2">
                    {b.category}
                  </div>
                  <h3 className="font-serif text-2xl text-charcoal group-hover:text-gold-700 transition-colors leading-snug">
                    {b.title}
                  </h3>
                  <p className="mt-3 text-[14px] text-charcoal/60 leading-relaxed line-clamp-3">
                    {b.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-[11px] tracking-[0.2em] uppercase text-charcoal/45">
                    <span>{formatDate(b.date)}</span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={11} /> {b.readTime}
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <Newsletter />
    </>
  );
}
