'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { categories } from '@/data/categories';

export default function CategoryGrid() {
  return (
    <section className="py-24 lg:py-32 bg-ivory">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="The Catalogue"
            title="Ten heritage crafts, one atelier."
            subtitle="Six rug typologies and four décor disciplines — each rooted in a regional craft cluster of India, each programmable to your specification."
          />
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-charcoal hover:text-gold-600 transition-colors"
          >
            View all products <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          {categories.map((c, i) => (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 5) * 0.06 }}
            >
              <Link
                href={`/products?category=${c.slug}`}
                className="group relative block aspect-[3/4] overflow-hidden bg-beige-50"
              >
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="object-cover transition-transform duration-[1500ms] ease-luxe group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-ivory">
                  <div className="text-[10px] tracking-[0.3em] uppercase text-gold-200 mb-1.5">
                    {c.group}
                  </div>
                  <div className="font-serif text-lg leading-tight">
                    {c.name}
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-ivory/70 group-hover:text-gold-200 transition-colors">
                    Explore <ArrowUpRight size={12} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
