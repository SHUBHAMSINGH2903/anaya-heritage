'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import Container from '@/components/ui/Container';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[720px] w-full overflow-hidden text-ivory">
      <Image
        src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=85"
        alt="A hand-knotted Anaya Heritage rug on a vertical loom in Bhadohi"
        fill
        priority
        sizes="100vw"
        className="object-cover scale-105 motion-safe:animate-[fadeIn_1.2s_ease-out_forwards]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/60 to-charcoal/85" />
      <div className="absolute inset-0 bg-noise opacity-25 mix-blend-overlay pointer-events-none" />

      {/* Side label */}
      <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 origin-left items-center gap-3 text-[10px] tracking-[0.5em] uppercase text-ivory/60 z-10">
        <span className="h-px w-10 bg-gold-300/60" />
        Atelier Bhadohi · Est. 1988
      </div>

      <Container className="relative z-10 h-full flex flex-col justify-end pb-24 lg:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-gold-200 mb-6"
        >
          <span className="h-px w-10 bg-gold-300/60" />
          Luxury Indian Export House
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="h-display max-w-5xl text-balance"
        >
          Handwoven heritage.
          <span className="block text-gradient-gold italic">Curated for the world.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55 }}
          className="mt-8 max-w-2xl text-base sm:text-lg text-ivory/75 leading-relaxed text-balance"
        >
          Anaya Heritage is a thirty-eight year old Indian atelier crafting
          hand-knotted rugs and handcrafted décor for the world&apos;s most
          discerning retailers, designers, and hospitality houses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/collections"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gold-gradient text-charcoal text-[11px] tracking-[0.3em] uppercase font-medium border border-gold-500/40 hover:shadow-luxe transition-all duration-500"
          >
            Explore Collections
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/request-quote"
            className="group inline-flex items-center gap-3 px-8 py-4 border border-ivory/40 text-ivory text-[11px] tracking-[0.3em] uppercase font-medium hover:bg-ivory hover:text-charcoal transition-all duration-500"
          >
            Request a Quote
          </Link>
        </motion.div>

        {/* Bottom row stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.95 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6 max-w-3xl border-t border-ivory/15 pt-8"
        >
          {[
            ['38', 'Years of craft'],
            ['64', 'Countries shipped'],
            ['1,200+', 'Artisan partners'],
            ['12', 'Heritage clusters'],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="font-serif text-3xl md:text-4xl text-gradient-gold">{n}</div>
              <div className="text-[11px] tracking-[0.25em] uppercase text-ivory/55 mt-1">{l}</div>
            </div>
          ))}
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] tracking-[0.4em] uppercase text-ivory/50 z-10"
      >
        Scroll
        <ArrowDown size={14} className="animate-bounce" />
      </motion.div>
    </section>
  );
}
