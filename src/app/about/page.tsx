import type { Metadata } from 'next';
import Image from 'next/image';
import Container from '@/components/ui/Container';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import Testimonials from '@/components/sections/Testimonials';
import CallToAction from '@/components/sections/CallToAction';
import { buildMetadata } from '@/lib/seo';
import { companyInfo } from '@/data/company';

export const metadata: Metadata = buildMetadata({
  title: 'About Us — A Bhadohi Atelier, Since 1988',
  description:
    'Founded in 1988 in Bhadohi, Anaya Heritage has grown into one of India&apos;s most respected export ateliers — 1,200+ artisans, 64 countries, GoodWeave certified.',
  path: '/about',
});

const timeline = [
  { year: '1988', title: 'Founded in Bhadohi', text: 'Anaya begins as a six-loom house weaving for European trading partners.' },
  { year: '1997', title: 'First Direct Export', text: 'First container shipped directly to a London retailer — the trade-direct model is born.' },
  { year: '2002', title: 'GoodWeave Certification', text: 'Anaya becomes one of the first hundred Indian houses to certify under GoodWeave.' },
  { year: '2008', title: 'Design Studio, New Delhi', text: 'Our design studio opens in Mehrauli to collaborate directly with European studios.' },
  { year: '2014', title: 'Hôtel Or Programme', text: 'Launch of our contract hospitality programme for international hotel groups.' },
  { year: '2019', title: 'Sustainability Charter', text: 'Adoption of our public Sustainability Charter — plant dyes, fair piece-rates, gender equality.' },
  { year: '2023', title: 'London Liaison', text: 'European liaison office opens at 24 Mortimer Street, Fitzrovia, London.' },
  { year: '2026', title: '64 Countries', text: 'A landmark year — Anaya Heritage now ships to 64 countries across six continents.' },
];

const values = [
  {
    t: 'Patience as a craft',
    d: 'A hand-knotted rug is grown, not woven. We refuse to rush the loom.',
  },
  {
    t: 'Honesty as a policy',
    d: 'Every certification, every piece-rate, every dye batch is documented. No greenwashing.',
  },
  {
    t: 'Equity as a baseline',
    d: 'Equal piece-rates for women weavers, audited by Sedex SMETA each year.',
  },
  {
    t: 'Mastery as a measure',
    d: 'A loom partner joins our network only after a six-month sample-only trial.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our House"
        title="A Bhadohi atelier with thirty-eight years of patient craft."
        subtitle="Anaya Heritage is a family-led Indian export house with a single, quiet ambition — to bring the world&apos;s finest handwoven and handcrafted goods to its most discerning interiors."
        image="https://images.unsplash.com/photo-1601925268450-3da3a3148b35?auto=format&fit=crop&w=2200&q=85"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />

      {/* Intro */}
      <section className="py-24 lg:py-32 bg-ivory">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Founded 1988"
                title="A loom-house, a design studio, and a logistics desk under one ivory roof."
              />
            </div>
            <div className="lg:col-span-7 space-y-5 text-[15px] leading-relaxed text-charcoal/70">
              <p>
                Anaya Heritage was founded by Mr. Rajesh Kumar Maurya in 1988 in
                Bhadohi, the historic carpet capital of India. What began with
                six looms and a single dye-house in a leased compound is today a
                240,000 square-foot atelier — yet remains, in its soul, a
                family-led loom-house.
              </p>
              <p>
                We are vertically integrated. Wool is hand-spun in our spinning
                yards. Yarn is dyed in our three Bhadohi dye-houses. Rugs are
                woven on 600 looms across a network of GoodWeave-certified
                partner workshops. Décor is produced in Moradabad (brass),
                Saharanpur (wood), Khurja & Jaipur (ceramic), and Makrana
                (marble) — overseen by a single Bhadohi project office.
              </p>
              <p>
                Every consignment leaves our compound after a 38-point quality
                check, with full certification, traceability, and consolidated
                logistics. We have never missed a shipping deadline.
              </p>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-charcoal/10">
            {companyInfo.stats.map((s) => (
              <div key={s.label} className="bg-ivory p-8 text-center">
                <div className="font-serif text-4xl lg:text-5xl text-gradient-gold">
                  {s.value}
                </div>
                <div className="text-[11px] tracking-[0.3em] uppercase text-charcoal/55 mt-2">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Image showcase */}
      <section className="py-24 lg:py-32 bg-ivory-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1611967164521-abae8fba4668?auto=format&fit=crop&w=1600&q=80"
                alt="Hand-cast brass workshop, Moradabad"
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-5 grid grid-rows-2 gap-6">
              <div className="relative overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1200&q=80"
                  alt="Hand-carved jali panel"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1200&q=80"
                  alt="Hand-painted Khurja ceramics"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section className="py-24 lg:py-32 bg-ivory">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="A Patient Story"
            title="Thirty-eight years, told in eight chapters."
            className="mb-16"
          />

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gold/30" />
            <ul className="space-y-12">
              {timeline.map((t, i) => (
                <li
                  key={t.year}
                  className={`relative grid grid-cols-1 lg:grid-cols-2 gap-8 ${
                    i % 2 === 0 ? '' : 'lg:[direction:rtl]'
                  }`}
                >
                  <div className={`relative ${i % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12 lg:[direction:ltr]'}`}>
                    <div className="font-serif text-4xl text-gradient-gold mb-1">{t.year}</div>
                    <h3 className="font-serif text-xl text-charcoal mb-2">{t.title}</h3>
                    <p className="text-[14px] text-charcoal/65 leading-relaxed">{t.text}</p>
                  </div>
                  <div className="hidden lg:block" />
                  <span className="absolute left-4 lg:left-1/2 top-2 -translate-x-1/2 w-3 h-3 rounded-full bg-gold-gradient ring-4 ring-ivory" />
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32 bg-beige-50">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Our Values"
            title="Four quiet promises that shape every loom."
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-charcoal/10">
            {values.map((v) => (
              <div key={v.t} className="bg-ivory p-8">
                <div className="font-serif text-5xl text-gold-300 mb-4">·</div>
                <h3 className="font-serif text-xl text-charcoal mb-3">{v.t}</h3>
                <p className="text-[14px] text-charcoal/60 leading-relaxed">{v.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Testimonials />

      <CallToAction
        title="Visit our atelier in Bhadohi."
        subtitle="Trade partners are welcome at our Bhadohi headquarters by appointment. We are a four-hour drive from Varanasi airport."
        primary={{ label: 'Plan a Visit', href: '/contact' }}
        secondary={{ label: 'Download Catalogue', href: '/download-catalogue' }}
      />
    </>
  );
}
