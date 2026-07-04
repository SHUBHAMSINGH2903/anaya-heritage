import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import ProductCard from '@/components/product/ProductCard';
import { featuredProducts } from '@/data/products';

export default function FeaturedProducts() {
  return (
    <section className="py-24 lg:py-32 bg-ivory-100">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Atelier Selections"
            title="A curated edit of our most beloved pieces."
            subtitle="Heirloom hand-knotted rugs, sculptural brass, hand-carved marble — selected from across our nine signature collections."
          />
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-charcoal hover:text-gold-600 transition-colors"
          >
            All products <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
          {featuredProducts.slice(0, 8).map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
