import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import Container from '@/components/ui/Container';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import ContactForm from '@/components/forms/ContactForm';
import FAQ from '@/components/sections/FAQ';
import { buildMetadata } from '@/lib/seo';
import { companyInfo } from '@/data/company';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Us — Trade Desk in India, London, & New Delhi',
  description:
    'Speak with our trade desk in Bhadohi, New Delhi, or London. Anaya Heritage typically replies within four working hours (IST).',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="A reply within four working hours."
        subtitle="Our trade desk operates from Bhadohi (HQ), New Delhi (Design Studio), and London (European liaison). Reach us by email, phone, or WhatsApp."
        image="https://images.unsplash.com/photo-1611967164521-abae8fba4668?auto=format&fit=crop&w=2200&q=85"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        height="sm"
      />

      {/* Quick contact cards */}
      <section className="py-20 lg:py-24 bg-ivory">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-charcoal/10">
            {[
              { i: Mail, t: 'Email', v: companyInfo.email, href: `mailto:${companyInfo.email}` },
              { i: Phone, t: 'Phone', v: companyInfo.phone, href: `tel:${companyInfo.phone.replace(/\s/g, '')}` },
              { i: MessageCircle, t: 'WhatsApp', v: companyInfo.whatsapp, href: `https://wa.me/${companyInfo.whatsapp.replace(/\D/g, '')}` },
              { i: Clock, t: 'Hours (IST)', v: 'Mon–Sat · 09:30 — 18:30' },
            ].map((c) => {
              const Icon = c.i;
              const inner = (
                <>
                  <Icon size={22} strokeWidth={1.5} className="text-gold-600 mb-4" />
                  <div className="text-[10px] tracking-[0.3em] uppercase text-charcoal/45 mb-1">
                    {c.t}
                  </div>
                  <div className="font-serif text-xl text-charcoal">{c.v}</div>
                </>
              );
              return c.href ? (
                <a
                  key={c.t}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="bg-ivory p-8 hover:bg-beige-50 transition-colors"
                >
                  {inner}
                </a>
              ) : (
                <div key={c.t} className="bg-ivory p-8">{inner}</div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Form + offices */}
      <section className="py-20 lg:py-28 bg-ivory-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Send a message"
                title="Tell us a little about your project."
                subtitle="We&apos;ll respond from the most relevant office — whether that&apos;s Bhadohi, Delhi, or London. Replies arrive within four working hours."
              />
              <div className="mt-10">
                <ContactForm />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-10">
              <h3 className="font-serif text-2xl text-charcoal">Our offices</h3>
              {companyInfo.offices.map((o) => (
                <div key={o.city} className="border-l border-gold pl-5">
                  <div className="text-[11px] tracking-[0.3em] uppercase text-gold-600 mb-2">
                    {o.label}
                  </div>
                  <div className="font-serif text-xl text-charcoal">{o.city}</div>
                  <p className="mt-2 text-[14px] text-charcoal/65 leading-relaxed">
                    {o.address}
                  </p>
                  <div className="mt-3 space-y-1 text-[13px] text-charcoal/65">
                    <a href={`tel:${o.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-gold-600 transition-colors">
                      <Phone size={12} /> {o.phone}
                    </a>
                    <a href={`mailto:${o.email}`} className="flex items-center gap-2 hover:text-gold-600 transition-colors">
                      <Mail size={12} /> {o.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Map placeholder */}
      <section className="bg-ivory">
        <div className="relative w-full h-[420px] overflow-hidden">
          <iframe
            title="Anaya Heritage HQ — Bhadohi"
            src="https://maps.google.com/maps?q=Bhadohi%2C%20Uttar%20Pradesh%2C%20India&t=&z=12&ie=UTF8&iwloc=&output=embed"
            className="absolute inset-0 w-full h-full grayscale-[0.4] contrast-[0.95]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="absolute top-6 left-6 bg-ivory/95 backdrop-blur-sm px-5 py-4 shadow-luxe max-w-xs">
            <div className="flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-gold-600">
              <MapPin size={12} /> Headquarters
            </div>
            <div className="font-serif text-lg text-charcoal mt-1">
              Anaya House, GT Road
            </div>
            <div className="text-[12px] text-charcoal/65">
              Bhadohi 221401, Uttar Pradesh, India
            </div>
          </div>
        </div>
      </section>

      <FAQ limit={6} />
    </>
  );
}
