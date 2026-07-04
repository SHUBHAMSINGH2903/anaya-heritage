'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { footerNav } from '@/data/navigation';
import { companyInfo } from '@/data/company';
import Container from '@/components/ui/Container';

export default function Footer() {
  return (
    <footer className="relative bg-charcoal text-ivory overflow-hidden">
      <div className="absolute inset-x-0 top-0 gold-rule" />
      <Container className="py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Image
              src="/logo-light.svg"
              alt="Anaya Heritage"
              width={200}
              height={50}
              className="h-12 w-auto mb-6"
            />
            <p className="text-ivory/70 text-[15px] leading-relaxed max-w-md">
              {companyInfo.legalName}. A house of handwoven heritage from
              Bhadohi, India — exporting hand-knotted, hand-tufted, and
              handcrafted décor to 64 countries.
            </p>

            <div className="mt-8 space-y-3 text-[13px] text-ivory/70">
              <div className="flex items-start gap-3">
                <MapPin size={14} className="mt-1 text-gold-300 flex-shrink-0" />
                <span>
                  {companyInfo.address.line1}
                  <br />
                  {companyInfo.address.line2}
                  <br />
                  {companyInfo.address.country}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-gold-300 flex-shrink-0" />
                <a href={`tel:${companyInfo.phone.replace(/\s/g, '')}`} className="hover:text-gold-200 transition-colors">
                  {companyInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={14} className="text-gold-300 flex-shrink-0" />
                <a href={`mailto:${companyInfo.email}`} className="hover:text-gold-200 transition-colors">
                  {companyInfo.email}
                </a>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={companyInfo.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 inline-flex items-center justify-center border border-ivory/15 hover:bg-gold hover:border-gold hover:text-charcoal transition-all"
              >
                <Instagram size={15} />
              </a>
              <a
                href={companyInfo.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 inline-flex items-center justify-center border border-ivory/15 hover:bg-gold hover:border-gold hover:text-charcoal transition-all"
              >
                <Linkedin size={15} />
              </a>
              <a
                href={companyInfo.social.pinterest}
                target="_blank"
                rel="noreferrer"
                aria-label="Pinterest"
                className="w-10 h-10 inline-flex items-center justify-center border border-ivory/15 hover:bg-gold hover:border-gold hover:text-charcoal text-[10px] tracking-widest transition-all"
              >
                Pin
              </a>
            </div>
          </div>

          {/* Nav columns */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {Object.entries(footerNav).map(([title, items]) => (
              <div key={title}>
                <h4 className="text-[11px] tracking-[0.3em] uppercase text-gold-300 mb-5">
                  {title}
                </h4>
                <ul className="space-y-2.5">
                  {items.map((it) => (
                    <li key={it.href}>
                      <Link
                        href={it.href}
                        className="text-[13px] text-ivory/70 hover:text-gold-200 transition-colors"
                      >
                        {it.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] tracking-[0.3em] uppercase text-gold-300 mb-5">
              The Atelier Letter
            </h4>
            <p className="text-[13px] text-ivory/70 leading-relaxed mb-5">
              Receive seasonal lookbooks, new collection previews, and trade-only
              pricing — once a month, never more.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-3"
            >
              <input
                type="email"
                required
                placeholder="your@studio.com"
                className="bg-transparent border-b border-ivory/20 px-0 py-2.5 text-[14px] text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-gold transition-colors"
              />
              <button
                type="submit"
                className="self-start mt-2 text-[11px] tracking-[0.3em] uppercase text-gold-200 hover:text-ivory transition-colors"
              >
                Subscribe →
              </button>
            </form>
          </div>
        </div>

        {/* Certifications strip */}
        <div className="mt-16 pt-10 border-t border-ivory/10">
          <div className="text-[10px] uppercase tracking-[0.3em] text-ivory/40 mb-4">
            Certifications
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[11px] tracking-[0.25em] uppercase text-ivory/60">
            {companyInfo.certifications.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </Container>

      <div className="border-t border-ivory/10">
        <Container className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] tracking-[0.25em] uppercase text-ivory/40">
          <span>© {new Date().getFullYear()} {companyInfo.legalName}. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-gold-200 transition-colors">
              Privacy
            </Link>
            <Link href="/contact" className="hover:text-gold-200 transition-colors">
              Terms
            </Link>
            <span>Crafted in India · Curated for the World</span>
          </div>
        </Container>
      </div>
    </footer>
  );
}
