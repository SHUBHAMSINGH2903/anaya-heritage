'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Container from '@/components/ui/Container';

export default function StorySection() {
  return (
    <section className="py-24 lg:py-32 bg-ivory overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1601925268450-3da3a3148b35?auto=format&fit=crop&w=1200&q=80"
                alt="Master weaver at a Bhadohi loom"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden md:block w-56 aspect-square overflow-hidden border-8 border-ivory shadow-luxe">
              <Image
                src="https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?auto=format&fit=crop&w=600&q=80"
                alt="Detail of a hand-tied knot"
                fill
                sizes="240px"
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <span className="eyebrow">Our House</span>
            <h2 className="h-section mt-4 text-balance">
              Thirty-eight years of patience,
              <span className="italic text-gradient-gold"> spun by hand.</span>
            </h2>
            <p className="mt-6 text-[15px] text-charcoal/65 leading-relaxed">
              Anaya Heritage began in 1988 as a small Bhadohi loom-house
              weaving for European trading partners. Over three decades, we have
              grown into one of India&apos;s most respected export ateliers — yet
              our soul remains the loom, the hand-spun yarn, and the patient
              weaver.
            </p>
            <p className="mt-4 text-[15px] text-charcoal/65 leading-relaxed">
              Today we serve 480+ designers, retailers, and hospitality groups
              in 64 countries, shipping from our headquarters in Bhadohi with a
              design studio in New Delhi and a liaison office in London.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 max-w-md">
              {[
                ['1988', 'Founded in Bhadohi'],
                ['GoodWeave', 'Certified since 2002'],
                ['480+', 'Designer partners'],
                ['64', 'Countries shipped'],
              ].map(([n, l]) => (
                <div key={l} className="border-l border-gold pl-4">
                  <div className="font-serif text-2xl text-charcoal">{n}</div>
                  <div className="text-[11px] tracking-[0.25em] uppercase text-charcoal/55 mt-1">
                    {l}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/about"
                className="inline-flex items-center gap-3 px-7 py-3.5 border border-charcoal text-charcoal text-[11px] tracking-[0.3em] uppercase font-medium hover:bg-charcoal hover:text-ivory transition-colors"
              >
                Our story <ArrowUpRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
