'use client';

import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';

const steps = [
  {
    n: '01',
    t: 'Brief & Concept',
    d: 'Moodboard, CAD, or photograph in — we return concept boards, yarn cards, and a price band within five working days.',
  },
  {
    n: '02',
    t: 'Sampling',
    d: 'Hand-painted strike-offs, full-size yarn dips, or 24×24" cuttings of your design — sample-fee credited on first PO.',
  },
  {
    n: '03',
    t: 'Production',
    d: 'Your project is assigned a Bhadohi project manager and produced under our GoodWeave-certified loom network.',
  },
  {
    n: '04',
    t: 'Quality & Wash',
    d: '38-point QC on every piece, finished, washed, and clipped under a single roof in our 240,000 sq.ft complex.',
  },
  {
    n: '05',
    t: 'Logistics',
    d: 'FOB, CIF, DDP, or Ex-Works — consolidated containers, LCL, or air-freight, plus optional drop-ship.',
  },
];

export default function ProcessSection() {
  return (
    <section className="py-24 lg:py-32 bg-ivory-100">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="From Brief to Bonded"
          title="A five-step process, refined over thirty-eight years."
          className="mb-16"
        />

        <div className="relative">
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-y-12 gap-x-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                className="relative text-center px-2"
              >
                <div className="relative inline-flex items-center justify-center w-24 h-24 mx-auto mb-6">
                  <span className="absolute inset-0 rounded-full border border-gold/40" />
                  <span className="absolute inset-2 rounded-full bg-ivory" />
                  <span className="relative font-serif text-2xl text-gradient-gold">
                    {s.n}
                  </span>
                </div>
                <h3 className="font-serif text-lg text-charcoal mb-2">
                  {s.t}
                </h3>
                <p className="text-[13px] text-charcoal/60 leading-relaxed">
                  {s.d}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
