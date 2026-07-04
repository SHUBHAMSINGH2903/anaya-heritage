'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Instagram as IG } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';

const tiles = [
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1611967164521-abae8fba4668?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1581922814484-0b48460b7010?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=600&q=80',
];

export default function InstagramFeed() {
  return (
    <section className="py-24 lg:py-32 bg-ivory">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="@anayaheritage"
            title="From the looms, the kilns, and the kitchens."
            subtitle="A daily atelier on Instagram — follow the cast brass, the carved jali, the indigo dyes, and the shipments leaving Mundra."
          />
          <a
            href="https://www.instagram.com/anayaheritage"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-charcoal hover:text-gold-600 transition-colors self-start lg:self-end"
          >
            <IG size={14} /> Follow on Instagram
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {tiles.map((t, i) => (
            <motion.a
              key={t + i}
              href="https://www.instagram.com/anayaheritage"
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.06 }}
              className="relative block aspect-square overflow-hidden group bg-beige-50"
            >
              <Image
                src={t}
                alt=""
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-[1500ms] ease-luxe group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-500" />
              <IG
                size={22}
                className="absolute inset-0 m-auto text-ivory opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </motion.a>
          ))}
        </div>
      </Container>
    </section>
  );
}
