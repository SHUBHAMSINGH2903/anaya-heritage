import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, ChevronRight, Sparkles } from 'lucide-react';
import Container from '@/components/ui/Container';
import ProductGallery from '@/components/product/ProductGallery';
import ProductCard from '@/components/product/ProductCard';
import Badge from '@/components/ui/Badge';
import QuoteForm from '@/components/forms/QuoteForm';
import Testimonials from '@/components/sections/Testimonials';
import { products, productMap } from '@/data/products';
import { categoryMap } from '@/data/categories';
import { buildMetadata, siteConfig } from '@/lib/seo';

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const p = productMap[params.slug];
  if (!p) {
    return buildMetadata({
      title: 'Product Not Found',
      path: `/products/${params.slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: `${p.name} — ${categoryMap[p.category].name}`,
    description: p.description,
    path: `/products/${p.slug}`,
    image: p.images[0],
  });
}

export default function ProductPage({ params }: PageProps) {
  const product = productMap[params.slug];
  if (!product) notFound();

  const cat = categoryMap[product.category];
  const related = products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 4);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images,
    brand: { '@type': 'Brand', name: siteConfig.name },
    category: cat.name,
    material: product.material,
    countryOfOrigin: 'IN',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="pt-32 lg:pt-40 pb-20 bg-ivory">
        <Container>
          {/* Crumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-charcoal/55 mb-10"
          >
            <Link href="/" className="hover:text-gold-600">
              Home
            </Link>
            <ChevronRight size={12} />
            <Link href="/products" className="hover:text-gold-600">
              Products
            </Link>
            <ChevronRight size={12} />
            <Link
              href={`/products?category=${cat.slug}`}
              className="hover:text-gold-600"
            >
              {cat.name}
            </Link>
            <ChevronRight size={12} />
            <span className="text-gold-600">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <ProductGallery images={product.images} alt={product.name} />
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-8">
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="gold">{product.collection}</Badge>
                  {product.badges?.map((b) => (
                    <Badge key={b}>{b}</Badge>
                  ))}
                </div>
                <div className="text-[10px] tracking-[0.35em] uppercase text-gold-600 mb-3">
                  {cat.name}
                </div>
                <h1 className="font-serif text-4xl lg:text-5xl text-charcoal leading-tight">
                  {product.name}
                </h1>
                <p className="mt-4 text-[15px] text-charcoal/65 leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="gold-rule" />

              <dl className="grid grid-cols-2 gap-y-5 gap-x-6">
                <SpecItem label="Material" value={product.material} />
                <SpecItem label="Origin" value={product.origin} />
                <SpecItem label="Style" value={product.style} />
                <SpecItem label="Collection" value={product.collection} />
                {product.weave && (
                  <SpecItem label="Weave" value={product.weave} />
                )}
                {product.knotDensity && (
                  <SpecItem label="Knot density" value={product.knotDensity} />
                )}
                {product.pileHeight && (
                  <SpecItem label="Pile height" value={product.pileHeight} />
                )}
                <SpecItem label="Craft time" value={product.craftTime} />
              </dl>

              <div>
                <div className="label-luxe mb-2">Available colours</div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <span
                      key={c}
                      className="px-3 py-1.5 border border-charcoal/15 text-[12px] text-charcoal/70"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="label-luxe mb-2">Available sizes</div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 border border-charcoal/15 text-[12px] text-charcoal/70"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <p className="text-[12px] text-charcoal/50 mt-3">
                  Bespoke sizes, colourways, and pile heights available on
                  request.
                </p>
              </div>

              <div className="gold-rule" />

              <div className="space-y-3">
                <Link
                  href={`/request-quote?product=${product.slug}`}
                  className="group inline-flex items-center justify-center gap-3 w-full px-8 py-4 bg-gold-gradient text-charcoal text-[11px] tracking-[0.3em] uppercase font-medium hover:shadow-luxe transition-all duration-500"
                >
                  Request Quotation <ArrowUpRight size={14} />
                </Link>
                <Link
                  href="/download-catalogue"
                  className="inline-flex items-center justify-center gap-3 w-full px-8 py-4 border border-charcoal text-charcoal text-[11px] tracking-[0.3em] uppercase font-medium hover:bg-charcoal hover:text-ivory transition-all duration-500"
                >
                  Download Catalogue
                </Link>
              </div>

              <div className="flex items-start gap-3 p-5 bg-beige-50 border border-charcoal/5">
                <Sparkles
                  size={18}
                  className="text-gold-600 flex-shrink-0 mt-0.5"
                />
                <div className="text-[13px] text-charcoal/65 leading-relaxed">
                  <strong className="text-charcoal">Custom-ready.</strong> This
                  design is available in your bespoke colourway, size, pile
                  height, and weave technique. Minimum 25 pieces.
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Story */}
      <section className="py-24 bg-ivory-100">
        <Container size="md">
          <div className="text-center max-w-3xl mx-auto">
            <span className="eyebrow justify-center">The Story</span>
            <h2 className="h-sub mt-4 text-balance">{product.name}</h2>
            <p className="mt-8 text-[16px] text-charcoal/70 leading-relaxed text-balance">
              {product.story}
            </p>
          </div>
        </Container>
      </section>

      {/* Inquiry form */}
      <section className="py-24 lg:py-32 bg-ivory">
        <Container size="md">
          <div className="text-center mb-12">
            <span className="eyebrow justify-center">Inquire</span>
            <h2 className="h-section mt-4 text-balance">
              Begin a project with <span className="italic">{product.name}</span>.
            </h2>
            <p className="mt-5 text-charcoal/65 max-w-xl mx-auto">
              Share your requirement and our trade desk will respond with
              indicative pricing, lead times, and sample availability within 48
              working hours.
            </p>
          </div>
          <QuoteForm prefillProduct={product.name} />
        </Container>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="py-24 bg-ivory-100">
          <Container>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
              <div>
                <span className="eyebrow">Continue Browsing</span>
                <h2 className="h-sub mt-4">More from {cat.name}</h2>
              </div>
              <Link
                href={`/products?category=${cat.slug}`}
                className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-charcoal hover:text-gold-600 transition-colors"
              >
                View all <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
              {related.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <Testimonials />
    </>
  );
}

function SpecItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] tracking-[0.3em] uppercase text-charcoal/45 mb-1">
        {label}
      </dt>
      <dd className="text-[14px] text-charcoal">{value}</dd>
    </div>
  );
}
