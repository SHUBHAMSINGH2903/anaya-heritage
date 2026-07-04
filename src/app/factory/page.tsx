import type { Metadata } from 'next';
import Image from 'next/image';
import Container from '@/components/ui/Container';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import CallToAction from '@/components/sections/CallToAction';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Our Factory — 240,000 sq.ft Atelier in Bhadohi',
  description:
    'A behind-the-scenes tour of the Anaya Heritage atelier — 240,000 sq.ft of looms, dye-houses, washing yards, finishing rooms, and a 38-person quality team.',
  path: '/factory',
});

const tour = [
  {
    n: '01',
    t: 'The Spinning Yard',
    d: 'Bikaneri wool arrives in 200 kg bales, is carded, and hand-spun by women spinners on traditional charkhas.',
    img: 'https://images.unsplash.com/photo-1601925268450-3da3a3148b35?auto=format&fit=crop&w=1600&q=80',
  },
  {
    n: '02',
    t: 'The Dye-House',
    d: 'Three dye-houses operate side-by-side: AZO-free synthetic, plant dyes, and small-batch experimentation.',
    img: 'https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?auto=format&fit=crop&w=1600&q=80',
  },
  {
    n: '03',
    t: 'The Loom Hall',
    d: '600 vertical and horizontal looms run six days a week, lit by north-facing skylights to preserve true colour.',
    img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
  },
  {
    n: '04',
    t: 'The Wash Yard',
    d: 'Each rug is washed in cold river water, sun-dried over a full day, and clipped on stretching frames.',
    img: 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1600&q=80',
  },
  {
    n: '05',
    t: 'The Finishing Room',
    d: 'Sculpted carving, hand-binding, and label sewing — a 14-person finishing team works on every piece.',
    img: 'https://images.unsplash.com/photo-1611967164521-abae8fba4668?auto=format&fit=crop&w=1600&q=80',
  },
  {
    n: '06',
    t: 'The QC & Packing',
    d: 'A 38-point QC check, photographed and reported for every piece, before vacuum-rolled packing.',
    img: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1600&q=80',
  },
];

export default function FactoryPage() {
  return (
    <>
      <PageHero
        eyebrow="The Atelier"
        title="240,000 square feet of patient craftsmanship."
        subtitle="A six-step tour through our Bhadohi atelier — from the spinning yard to the packing line. Trade partners are welcome to visit by appointment."
        image="https://images.unsplash.com/photo-1601925268450-3da3a3148b35?auto=format&fit=crop&w=2200&q=85"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Factory' }]}
      />

      {/* Overview */}
      <section className="py-24 lg:py-32 bg-ivory">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Bhadohi Atelier"
                title="One roof, six processes, zero hidden steps."
                subtitle="From wool to wash, every step happens at our Bhadohi compound — under a single quality regime and a single project manager."
              />
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 gap-px bg-charcoal/10">
              {[
                ['240,000 sq.ft', 'Compound area'],
                ['600', 'Vertical looms'],
                ['3', 'Dye-houses'],
                ['38', 'QC personnel'],
                ['62%', 'Solar-powered'],
                ['ISO 9001', 'Quality certified'],
              ].map(([n, l]) => (
                <div key={l} className="bg-ivory p-6 text-center">
                  <div className="font-serif text-3xl text-charcoal">{n}</div>
                  <div className="text-[11px] tracking-[0.25em] uppercase text-charcoal/55 mt-2">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Tour */}
      <section className="py-24 lg:py-32 bg-ivory-100">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="A Six-Step Tour"
            title="From bale to bond, the journey of a rug."
            className="mb-16"
          />

          <div className="space-y-24">
            {tour.map((t, i) => {
              const reversed = i % 2 === 1;
              return (
                <article
                  key={t.n}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
                >
                  <div
                    className={`lg:col-span-7 relative aspect-[4/3] overflow-hidden ${
                      reversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <Image
                      src={t.img}
                      alt={t.t}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div
                    className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}
                  >
                    <div className="font-serif text-6xl text-gradient-gold mb-4 leading-none">
                      {t.n}
                    </div>
                    <h3 className="font-serif text-3xl text-charcoal text-balance">
                      {t.t}
                    </h3>
                    <p className="mt-5 text-[15px] text-charcoal/65 leading-relaxed">
                      {t.d}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Cluster network */}
      <section className="py-24 lg:py-32 bg-ivory">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Beyond Bhadohi"
            title="Twelve craft clusters across India."
            subtitle="For brass, marble, wood, and ceramic, we operate satellite project offices that report into our Bhadohi headquarters."
            className="mb-12"
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-charcoal/10 max-w-5xl mx-auto">
            {[
              ['Bhadohi, UP', 'Rugs HQ'],
              ['Mirzapur, UP', 'Rugs partner'],
              ['Bikaner, RJ', 'Wool spinning'],
              ['Murshidabad, WB', 'Jute'],
              ['Warangal, TS', 'Cotton dhurrie'],
              ['Jaipur, RJ', 'Knotting / Ceramics'],
              ['Moradabad, UP', 'Brass'],
              ['Saharanpur, UP', 'Wood'],
              ['Makrana, RJ', 'White marble'],
              ['Udaipur, RJ', 'Onyx / dark marble'],
              ['Khurja, UP', 'Stoneware ceramic'],
              ['Auroville, TN', 'Studio ceramic'],
            ].map(([c, p]) => (
              <div key={c} className="bg-ivory p-5 text-center">
                <div className="font-serif text-lg text-charcoal">{c}</div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-gold-600 mt-1">
                  {p}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CallToAction
        title="Visit our atelier in Bhadohi."
        subtitle="Trade partners are welcome at our Bhadohi headquarters by appointment. We are a four-hour drive or 35-minute flight from Varanasi."
        primary={{ label: 'Plan a Visit', href: '/contact' }}
        secondary={{ label: 'Virtual Tour', href: '/contact' }}
        image="https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?auto=format&fit=crop&w=2200&q=85"
      />
    </>
  );
}
