import type { Metadata } from 'next';
import Image from 'next/image';
import { Award, Droplets, Leaf, Recycle, Sun, Users } from 'lucide-react';
import Container from '@/components/ui/Container';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import CallToAction from '@/components/sections/CallToAction';
import { buildMetadata } from '@/lib/seo';
import { companyInfo } from '@/data/company';

export const metadata: Metadata = buildMetadata({
  title: 'Sustainability — Plant Dyes, Fair Looms, Honest Audits',
  description:
    'Anaya Heritage&apos;s public Sustainability Charter — plant dyes, fair piece-rates, GoodWeave certification, ISO 14001, gender equality, solar-powered ateliers.',
  path: '/sustainability',
});

const pillars = [
  {
    icon: Leaf,
    t: 'Plant-Based Dyes',
    d: 'For Sutra and Terra, we still boil madder, walnut, indigo, and pomegranate in our Bhadohi dye-houses.',
  },
  {
    icon: Droplets,
    t: 'Reed-Bed Wastewater',
    d: 'All dye-house wastewater is filtered through engineered reed beds before being released into irrigation channels.',
  },
  {
    icon: Sun,
    t: 'Solar-Powered Atelier',
    d: '62% of our Bhadohi complex now runs on rooftop solar; we are on track for 90% by 2028.',
  },
  {
    icon: Recycle,
    t: 'Circular Materials',
    d: 'Our Chindi rugs are 100% rescued textile off-cuts; jute is biodegradable, wool is plastic-free.',
  },
  {
    icon: Users,
    t: 'Fair Piece-Rates',
    d: 'Equal piece-rates for women weavers, audited by Sedex SMETA annually. 18% revenue-share for spinning co-ops.',
  },
  {
    icon: Award,
    t: 'Independent Certification',
    d: 'GoodWeave (child-labour-free), Care & Fair, ISO 9001 & 14001, SA8000, GOTS for cotton.',
  },
];

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Sustainability"
        title="Sustainability is a craft, not a slogan."
        subtitle="Our public Sustainability Charter is audited, measured, and reported. We choose plant dyes over claims, fair piece-rates over PR, and reed beds over greenwashing."
        image="https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=2200&q=85"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Sustainability' }]}
      />

      {/* Pillars */}
      <section className="py-24 lg:py-32 bg-ivory">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="The Charter"
            title="Six commitments, audited every year."
            subtitle="No carbon-offset receipts, no biodegradable packaging stickers. Real commitments, measured by independent auditors, published openly."
            className="mb-16"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.t}
                  className="bg-beige-50 p-8 border border-charcoal/5 hover:border-gold/40 transition-colors duration-500"
                >
                  <Icon
                    size={28}
                    strokeWidth={1.4}
                    className="text-gold-600 mb-5"
                  />
                  <h3 className="font-serif text-xl text-charcoal mb-2">
                    {p.t}
                  </h3>
                  <p className="text-[14px] text-charcoal/65 leading-relaxed">
                    {p.d}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Numbers */}
      <section className="py-24 lg:py-32 bg-charcoal text-ivory">
        <Container>
          <SectionHeading
            align="center"
            light
            eyebrow="The Numbers"
            title="What we measure, we improve."
            className="mb-16"
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-ivory/10">
            {[
              ['62%', 'Solar-powered facility'],
              ['100%', 'GoodWeave-certified looms'],
              ['41%', 'Less water vs industry'],
              ['18%', 'Revenue-share to co-ops'],
              ['1,200+', 'Artisan partners'],
              ['ZERO', 'Child labour incidents (since 2002)'],
              ['38pt', 'Quality inspection'],
              ['ISO', '9001 & 14001 certified'],
            ].map(([n, l]) => (
              <div key={l} className="bg-charcoal p-8 text-center">
                <div className="font-serif text-3xl lg:text-4xl text-gradient-gold">
                  {n}
                </div>
                <div className="text-[11px] tracking-[0.25em] uppercase text-ivory/55 mt-2">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Behind the scenes images */}
      <section className="py-24 lg:py-32 bg-ivory-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?auto=format&fit=crop&w=1800&q=85"
                alt="Plant dye vats in our Bhadohi dye-house"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-5 grid grid-rows-2 gap-6">
              <div className="relative overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1601925268450-3da3a3148b35?auto=format&fit=crop&w=1200&q=80"
                  alt="A weaver in our GoodWeave-certified loom network"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80"
                  alt="Hand-spun wool drying in the Bhadohi yard"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Certifications */}
      <section className="py-24 lg:py-32 bg-ivory">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Audited & Certified"
            title="Six independent certifications, refreshed every year."
            className="mb-12"
          />
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 max-w-4xl mx-auto">
            {companyInfo.certifications.map((c) => (
              <div
                key={c}
                className="font-serif text-xl text-charcoal/70 hover:text-charcoal transition-colors"
              >
                {c}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CallToAction
        title="Request our Sustainability Report 2026."
        subtitle="A 48-page audited report covering plant dyes, fair piece-rates, water, energy, waste, and certifications. PDF, sent by email."
        primary={{ label: 'Request Report', href: '/download-catalogue' }}
        secondary={{ label: 'Talk to Us', href: '/contact' }}
        image="https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=2200&q=85"
      />
    </>
  );
}
