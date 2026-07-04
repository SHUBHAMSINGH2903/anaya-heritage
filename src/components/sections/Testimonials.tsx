'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { testimonials } from '@/data/testimonials';

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];

  useEffect(() => {
    const id = setInterval(
      () => setI((x) => (x + 1) % testimonials.length),
      7000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative py-24 lg:py-32 bg-charcoal text-ivory overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-15 mix-blend-overlay pointer-events-none" />

      <Container>
        <SectionHeading
          align="center"
          light
          eyebrow="Trusted Worldwide"
          title="Words from our trade partners"
          subtitle="A small sample of the designers, retailers, and hospitality groups who entrust their interiors to our looms."
          className="mb-16"
        />

        <div className="relative max-w-4xl mx-auto">
          <Quote
            size={56}
            className="text-gold-400/30 absolute -top-4 left-0"
            strokeWidth={1}
          />

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative pt-12"
            >
              <p className="font-serif text-2xl md:text-3xl leading-relaxed text-ivory text-balance">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-10 flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center font-serif text-xl text-charcoal">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <div className="text-[15px] text-ivory">{t.author}</div>
                  <div className="text-[11px] tracking-[0.25em] uppercase text-gold-300 mt-1">
                    {t.role} · {t.company}
                  </div>
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="mt-12 flex items-center justify-between">
            <div className="flex gap-1.5">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  aria-label={`Testimonial ${idx + 1}`}
                  className={`h-px transition-all duration-500 ${
                    idx === i ? 'bg-gold w-12' : 'bg-ivory/20 w-6'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  setI((x) => (x - 1 + testimonials.length) % testimonials.length)
                }
                aria-label="Previous"
                className="w-10 h-10 inline-flex items-center justify-center border border-ivory/15 hover:bg-gold hover:border-gold hover:text-charcoal transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => setI((x) => (x + 1) % testimonials.length)}
                aria-label="Next"
                className="w-10 h-10 inline-flex items-center justify-center border border-ivory/15 hover:bg-gold hover:border-gold hover:text-charcoal transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
