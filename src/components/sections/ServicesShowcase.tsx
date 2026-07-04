'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Building2, Hotel, PackageSearch, Sparkles } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';

const services = [
  {
    icon: Sparkles,
    title: 'Private Label',
    desc: 'Your brand on our craft — custom designs, packaging, hangtags, photography, drop-ship logistics.',
    href: '/private-label',
  },
  {
    icon: Hotel,
    title: 'Hospitality',
    desc: 'Contract-grade rugs, lighting, and décor for hotels, residences, and member clubs worldwide.',
    href: '/hospitality',
  },
  {
    icon: PackageSearch,
    title: 'Sourcing Services',
    desc: 'Beyond our atelier — full-spectrum India sourcing for textiles, furniture, lighting, and accessories.',
    href: '/sourcing-services',
  },
  {
    icon: Building2,
    title: 'Factory & Atelier',
    desc: 'A 240,000 sq.ft Bhadohi complex with 600 looms, three dye-houses, and a QC team of 38.',
    href: '/factory',
  },
];

export default function ServicesShowcase() {
  return (
    <section className="py-24 lg:py-32 bg-beige-50">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Trade Services"
          title="A house, an atelier, a partner."
          subtitle="Four programmes that allow trade partners to scale with us — from a single sample to a 1,300-piece hospitality consignment."
          className="mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: (i % 4) * 0.1 }}
              >
                <Link
                  href={s.href}
                  className="group relative h-full block p-8 bg-ivory border border-charcoal/5 hover:border-gold/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-luxe"
                >
                  <Icon
                    size={28}
                    strokeWidth={1.4}
                    className="text-gold-600 mb-6"
                  />
                  <h3 className="font-serif text-xl text-charcoal mb-3">
                    {s.title}
                  </h3>
                  <p className="text-[14px] text-charcoal/60 leading-relaxed mb-6">
                    {s.desc}
                  </p>
                  <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-charcoal group-hover:text-gold-600 transition-colors">
                    Learn more <ArrowUpRight size={12} />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
