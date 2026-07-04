'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Container from '@/components/ui/Container';

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  image?: string;
}

export default function CallToAction({
  eyebrow = 'Begin a Project',
  title,
  subtitle,
  primary = { label: 'Request a Quote', href: '/request-quote' },
  secondary = { label: 'Contact Us', href: '/contact' },
  image = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=85',
}: Props) {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden text-ivory">
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-charcoal/80" />
      <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="max-w-3xl"
        >
          <span className="text-[11px] tracking-[0.4em] uppercase text-gold-200">
            {eyebrow}
          </span>
          <h2 className="h-section mt-4 text-ivory text-balance">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-6 max-w-2xl text-ivory/70 text-base leading-relaxed">
              {subtitle}
            </p>
          )}

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={primary.href}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gold-gradient text-charcoal text-[11px] tracking-[0.3em] uppercase font-medium hover:shadow-luxe transition-all duration-500"
            >
              {primary.label}
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href={secondary.href}
              className="group inline-flex items-center gap-3 px-8 py-4 border border-ivory/40 text-ivory text-[11px] tracking-[0.3em] uppercase font-medium hover:bg-ivory hover:text-charcoal transition-all duration-500"
            >
              {secondary.label}
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
