'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Container from './Container';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image: string;
  crumbs?: Crumb[];
  height?: 'sm' | 'md' | 'lg';
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  crumbs = [],
  height = 'md',
}: PageHeroProps) {
  return (
    <section
      className={`relative w-full overflow-hidden text-ivory ${
        height === 'sm'
          ? 'h-[44vh] min-h-[360px]'
          : height === 'lg'
          ? 'h-[80vh] min-h-[600px]'
          : 'h-[64vh] min-h-[480px]'
      }`}
    >
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/55 to-charcoal/75" />
      <div className="absolute inset-0 bg-noise mix-blend-overlay opacity-30" />

      <Container className="relative z-10 h-full flex flex-col justify-end pb-16">
        {crumbs.length > 0 && (
          <motion.nav
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-ivory/70"
          >
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-2">
                {c.href ? (
                  <Link
                    href={c.href}
                    className="hover:text-gold-200 transition-colors"
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-gold-200">{c.label}</span>
                )}
                {i < crumbs.length - 1 && (
                  <ChevronRight size={12} className="opacity-50" />
                )}
              </span>
            ))}
          </motion.nav>
        )}

        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[11px] uppercase tracking-[0.4em] text-gold-200 mb-4"
          >
            {eyebrow}
          </motion.span>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="h-display text-ivory max-w-4xl text-balance"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="mt-6 max-w-2xl text-[15px] sm:text-base text-ivory/80 leading-relaxed text-balance"
          >
            {subtitle}
          </motion.p>
        )}
      </Container>
    </section>
  );
}
