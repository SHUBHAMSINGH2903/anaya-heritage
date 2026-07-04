'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { faqs } from '@/data/faqs';

interface FAQProps {
  limit?: number;
  showHeading?: boolean;
}

export default function FAQ({ limit, showHeading = true }: FAQProps) {
  const items = limit ? faqs.slice(0, limit) : faqs;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 lg:py-32 bg-ivory">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-4">
            {showHeading && (
              <SectionHeading
                eyebrow="Frequently Asked"
                title="A clear, honest answer to every question."
                subtitle="If your question isn't here, our trade desk is one email away — we typically reply within four working hours."
              />
            )}
          </div>
          <div className="lg:col-span-8">
            <ul className="divide-y divide-charcoal/10 border-t border-charcoal/10">
              {items.map((f, idx) => (
                <li key={f.question}>
                  <button
                    onClick={() => setOpen(open === idx ? null : idx)}
                    className="w-full flex items-start justify-between gap-6 py-6 text-left group"
                  >
                    <div>
                      {f.group && (
                        <div className="text-[10px] tracking-[0.3em] uppercase text-gold-600 mb-2">
                          {f.group}
                        </div>
                      )}
                      <h3 className="font-serif text-xl md:text-2xl text-charcoal group-hover:text-gold-600 transition-colors">
                        {f.question}
                      </h3>
                    </div>
                    <span className="w-9 h-9 mt-1 flex-shrink-0 inline-flex items-center justify-center border border-charcoal/15 group-hover:bg-charcoal group-hover:text-ivory group-hover:border-charcoal transition-colors">
                      {open === idx ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-12 text-[15px] leading-relaxed text-charcoal/70 max-w-3xl">
                          {f.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
