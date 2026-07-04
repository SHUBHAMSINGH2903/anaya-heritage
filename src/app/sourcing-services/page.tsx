import type { Metadata } from 'next';
import Image from 'next/image';
import { Compass, FileSearch, HandCoins, Package2, ShieldCheck, Users } from 'lucide-react';
import Container from '@/components/ui/Container';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import CallToAction from '@/components/sections/CallToAction';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Sourcing Services — India Sourcing Beyond Our Atelier',
  description:
    'Beyond our own atelier, Anaya Heritage offers full-spectrum India sourcing for furniture, textiles, lighting, and accessories — vetted suppliers, quality control, consolidated logistics.',
  path: '/sourcing-services',
});

const services = [
  { icon: Compass, t: 'Supplier Discovery', d: 'Pre-vetted access to 600+ Indian workshops across 12 craft clusters, beyond our own atelier.' },
  { icon: FileSearch, t: 'Factory Audits', d: 'Sedex SMETA, SA8000, BSCI, and custom-spec audits on your behalf — on the ground.' },
  { icon: ShieldCheck, t: 'Quality Control', d: 'Pre-shipment 38-point inspections, AQL sampling, and photo / video reporting.' },
  { icon: HandCoins, t: 'Price Benchmarking', d: 'Transparent costing analyses to ensure you pay the right price for the right craft.' },
  { icon: Users, t: 'Project Management', d: 'A single PM coordinates 5–20 vendors into a single shipment, on a single timeline.' },
  { icon: Package2, t: 'Consolidation & Logistics', d: 'Pick-pack-ship FCL or LCL from Mundra, Nhava Sheva, or Chennai under one B/L.' },
];

export default function SourcingPage() {
  return (
    <>
      <PageHero
        eyebrow="Sourcing Services"
        title="A single India desk for your entire home category."
        subtitle="Beyond Anaya's own atelier, we operate a fully-staffed sourcing desk that procures, audits, QC's, consolidates, and ships from 600+ vetted Indian suppliers."
        image="https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=2200&q=85"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/private-label' },
          { label: 'Sourcing Services' },
        ]}
      />

      {/* Intro */}
      <section className="py-24 lg:py-32 bg-ivory">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <SectionHeading
                eyebrow="Why Anaya as your Sourcing Desk"
                title="The atelier you know, with the network you need."
                subtitle="When you source through Anaya you inherit eighteen years of supplier relationships, on-the-ground project management, and consolidated logistics — without setting up a single India office."
              />
              <ul className="mt-8 space-y-3 text-[15px] text-charcoal/70">
                {[
                  '600+ pre-vetted suppliers across 12 craft clusters',
                  'On-the-ground 14-person sourcing team',
                  'Single PO, single invoice, single shipment',
                  'Sedex SMETA-audited supply chain on demand',
                  'Insurance & escrow on every transaction',
                ].map((p) => (
                  <li key={p} className="flex gap-3 items-start">
                    <span className="w-1.5 h-1.5 mt-2 rounded-full bg-gold flex-shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1581922814484-0b48460b7010?auto=format&fit=crop&w=1400&q=80"
                alt="Sourcing desk floor in Bhadohi"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="py-24 lg:py-32 bg-ivory-100">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="What We Source For You"
            title="Six services, à la carte or end-to-end."
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.t}
                  className="bg-ivory p-8 border border-charcoal/5 hover:border-gold/40 transition-colors duration-500"
                >
                  <Icon size={28} strokeWidth={1.4} className="text-gold-600 mb-5" />
                  <h3 className="font-serif text-xl text-charcoal mb-2">{s.t}</h3>
                  <p className="text-[14px] text-charcoal/65 leading-relaxed">{s.d}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Verticals */}
      <section className="py-24 lg:py-32 bg-ivory">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Beyond Our Catalogue"
            title="Verticals we source across India."
            className="mb-12"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-charcoal/10">
            {[
              ['Solid wood furniture', 'Jodhpur, Saharanpur'],
              ['Upholstered furniture', 'Greater Noida, Mumbai'],
              ['Decorative lighting', 'Moradabad, Jodhpur'],
              ['Hand-block textiles', 'Bagru, Sanganer, Jaipur'],
              ['Carpets & rugs', 'Bhadohi, Mirzapur, Jaipur'],
              ['Tabletop & dinnerware', 'Khurja, Jaipur, Auroville'],
              ['Bath & body', 'Aurangabad, Cochin'],
              ['Outdoor furniture', 'Bangalore, Coimbatore'],
              ['Décor accessories', 'Moradabad, Saharanpur'],
              ['Festive & gifting', 'Jaipur, Delhi NCR'],
              ['Hand-made paper', 'Sanganer, Pondicherry'],
              ['Apparel & fashion', 'Tirupur, Bangalore'],
            ].map(([t, c]) => (
              <div key={t} className="bg-ivory p-6">
                <div className="font-serif text-lg text-charcoal">{t}</div>
                <div className="text-[11px] tracking-[0.25em] uppercase text-gold-600 mt-2">
                  {c}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CallToAction
        title="Brief our sourcing desk on your category."
        subtitle="Whether you need a single audit or a full India desk — share your specifications and we'll respond with a structured sourcing plan within five working days."
        primary={{ label: 'Brief Our Desk', href: '/request-quote' }}
        secondary={{ label: 'Talk to Us', href: '/contact' }}
        image="https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=2200&q=85"
      />
    </>
  );
}
