'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import { mainNav } from '@/data/navigation';
import { companyInfo } from '@/data/company';
import { cn } from '@/lib/utils';

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setActive(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const transparent = !scrolled && pathname === '/';

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden lg:block bg-charcoal text-ivory/80 text-[11px] tracking-[0.2em] uppercase">
        <div className="container-luxe flex items-center justify-between py-2.5">
          <div className="flex items-center gap-6">
            <span className="text-gold-200">Trusted by 480+ designers worldwide</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${companyInfo.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-2 hover:text-gold-200 transition-colors"
            >
              <Phone size={12} /> {companyInfo.phone}
            </a>
            <a
              href={`mailto:${companyInfo.email}`}
              className="flex items-center gap-2 hover:text-gold-200 transition-colors"
            >
              <Mail size={12} /> {companyInfo.email}
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-500 ease-luxe',
          transparent
            ? 'bg-transparent backdrop-blur-0'
            : 'bg-ivory/85 backdrop-blur-xl border-b border-charcoal/5'
        )}
        onMouseLeave={() => setActive(null)}
      >
        <div className="container-luxe flex items-center justify-between py-4 lg:py-5">
          <Link href="/" aria-label="Anaya Heritage home" className="flex-shrink-0">
            <Image
              src={transparent ? '/logo-light.svg' : '/logo.svg'}
              alt="Anaya Heritage"
              width={180}
              height={44}
              className="h-10 w-auto"
              priority
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {mainNav.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setActive(item.label)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-4 py-2 text-[12px] tracking-[0.25em] uppercase font-medium transition-colors',
                    transparent
                      ? 'text-ivory hover:text-gold-200'
                      : 'text-charcoal hover:text-gold-600',
                    pathname === item.href && 'text-gold-600'
                  )}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown
                      size={12}
                      className="opacity-70 transition-transform"
                    />
                  )}
                </Link>
                <AnimatePresence>
                  {item.children && active === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.25 }}
                      className="absolute left-0 top-full pt-3 min-w-[260px]"
                    >
                      <div className="bg-ivory border border-charcoal/5 shadow-luxe py-3">
                        <div className="gold-rule mx-4 mb-2" />
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-5 py-2 text-[13px] text-charcoal/80 hover:text-gold-600 hover:bg-beige-50 transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/request-quote"
              className={cn(
                'group relative inline-flex items-center gap-2 px-6 py-3 text-[11px] tracking-[0.28em] uppercase font-medium border transition-all duration-500',
                transparent
                  ? 'border-ivory/40 text-ivory hover:bg-ivory hover:text-charcoal'
                  : 'border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory'
              )}
            >
              Request Quote
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((s) => !s)}
            aria-label="Toggle menu"
            className={cn(
              'lg:hidden p-2 -mr-2',
              transparent ? 'text-ivory' : 'text-charcoal'
            )}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-charcoal/95 backdrop-blur-md pt-20 lg:hidden overflow-y-auto"
          >
            <div className="container-luxe py-8">
              <ul className="flex flex-col divide-y divide-ivory/10">
                {mainNav.map((item) => (
                  <li key={item.label} className="py-2">
                    <Link
                      href={item.href}
                      className="block py-3 text-2xl font-serif text-ivory hover:text-gold-200 transition-colors"
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <ul className="pl-4 pb-3 space-y-1.5">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="text-[13px] text-ivory/70 hover:text-gold-200 transition-colors"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/request-quote"
                  className="btn-gold w-full justify-center"
                >
                  Request Quote
                </Link>
                <Link href="/contact" className="btn-outline border-ivory/40 text-ivory w-full justify-center">
                  Contact
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
