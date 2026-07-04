import type { Metadata } from 'next';
import Image from 'next/image';
import { Award, Boxes, Building2, ClipboardCheck, Globe2, ShieldCheck } from 'lucide-react';
import Container from '@/components/ui/Container';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import CallToAction from '@/components/sections/CallToAction';
import FAQ from '@/components/sections/FAQ';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Hospitality — Contract-grade Rugs & Décor for Hotels',
  description:
    'The Anaya Heritage Hôtel Or programme — contract-grade hand-tufted rugs, bespoke brass lighting, hand-carved marble accents, and consolidated logistics for hotels, residences, and member clubs.',
  path: '/hospitality',
});

const benefits = [
  { icon: Award, t: 'Contract-grade construction', d: '1,800–2,400 GSM densities, reinforced backings, FR-treated yarns, custom underlay.' },
  { icon: Boxes, t: 'Consolidated logistics', d: 'A single container, packed in installation order, with itemised carton manifests.' },
  { icon: ClipboardCheck, t: 'Single project manager', d: 'One named PM across rugs, lighting, marble, and brass — owns your project end-to-end.' },
  { icon: ShieldCheck, t: 'On-site QC', d: 'Every piece passes a 38-point QC in Bhadohi; we share photo + video QC reports.' },
  { icon: Globe2, t: 'DDP shipping worldwide', d: 'Duties, taxes, and customs included — your project lands in your warehouse, not your port.' },
  { icon: Building2, t: 'Sample suite delivered', d: 'Strike-offs, yarn dips, marble swatches, and brass finish boards shipped within 14 days.' },
];

const clients = [
  'Norden Hospitality Group · Lofoten Resort',
  'Aman Resorts · Three Suite Programmes',
  'Six Senses · Goa & Bhutan',
  'Soho House · Three European Properties',
  'Belle Maison · Maldives Beach Villa',
  'Aman London · Mayfair Townhouse',
];

export default function HospitalityPage() {
  return (
    <>
      <PageHero
        eyebrow="Hôtel Or Programme"
        title="A hospitality service the world's finest hotels return to."
        subtitle="Bespoke rugs, sculptural brass, hand-carved marble, and hand-painted ceramics — produced, packed, and shipped under a single project manager for resorts, residences, and member clubs worldwide."
        image="https://images.unsplash.com/photo-1564540583246-934409427776?auto=format&fit=crop&w=2200&q=85"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/private-label' },
          { label: 'Hospitality' },
        ]}
      />

      {/* Intro */}
      <section className="py-24 lg:py-32 bg-ivory">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <SectionHeading
                eyebrow="Why Hôtel Or"
                title="A 220-key resort. 1,300 bespoke pieces. One container. One PM."
                subtitle="The Hôtel Or programme is built around a single insight: hospitality projects don't fail in design — they fail in logistics. Our model collapses six suppliers into one, with a single PM, a single QC line, and a single consolidated shipment."
              />
              <div className="mt-10 grid grid-cols-2 gap-4 max-w-md">
                {[
                  ['220', 'Largest project (keys)'],
                  ['1,300', 'Pieces in a single PO'],
                  ['6 mo', 'Concept to bond'],
                  ['48 hrs', 'Ahead of schedule'],
                ].map(([n, l]) => (
                  <div key={l} className="border-l border-gold pl-4">
                    <div className="font-serif text-3xl text-charcoal">{n}</div>
                    <div className="text-[11px] tracking-[0.25em] uppercase text-charcoal/55 mt-1">
                      {l}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80"
                alt="A luxury hotel lobby with a custom Anaya Heritage rug"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="py-24 lg:py-32 bg-ivory-100">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="The Programme"
            title="Six promises behind every Hôtel Or project."
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.t}
                  className="bg-ivory p-8 border border-charcoal/5 hover:border-gold/40 transition-colors duration-500"
                >
                  <Icon
                    size={28}
                    strokeWidth={1.4}
                    className="text-gold-600 mb-5"
                  />
                  <h3 className="font-serif text-xl text-charcoal mb-2">
                    {b.t}
                  </h3>
                  <p className="text-[14px] text-charcoal/65 leading-relaxed">
                    {b.d}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Capabilities */}
      <section className="py-24 lg:py-32 bg-ivory">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Capabilities"
                title="One atelier, four crafts, infinite custom."
              />
            </div>
            <div className="lg:col-span-7">
              <ul className="divide-y divide-charcoal/10 border-t border-charcoal/10">
                {[
                  {
                    t: 'Bespoke contract rugs',
                    d: 'Hand-tufted and hand-knotted, 6–22 mm pile, custom GSM, FR treatments, reinforced backings, large-format hospitality sizes.',
                  },
                  {
                    t: 'Custom brass lighting & accessories',
                    d: 'Pendants, sconces, wall art, bar accessories, signage, hardware — cast or spun, polished or patinated.',
                  },
                  {
                    t: 'Marble & onyx feature pieces',
                    d: 'Reception desks, vanities, table tops, lifestyle accessories — hand-carved in Makrana and Udaipur.',
                  },
                  {
                    t: 'Hand-carved wood architecture',
                    d: 'Jali screens, panelling, headboards, wardrobes, partitions — Saharanpur carved in sheesham or mango.',
                  },
                  {
                    t: 'Ceramic & stoneware',
                    d: 'Custom dinnerware, bathroom amenities, garden planters, and bespoke art pieces in stoneware or terracotta.',
                  },
                ].map((c) => (
                  <li key={c.t} className="py-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <h3 className="font-serif text-xl md:text-2xl text-charcoal">
                      {c.t}
                    </h3>
                    <p className="md:col-span-2 text-[14px] text-charcoal/65 leading-relaxed">
                      {c.d}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Clients */}
      <section className="py-24 lg:py-32 bg-charcoal text-ivory">
        <Container>
          <SectionHeading
            align="center"
            light
            eyebrow="Selected Projects"
            title="A house trusted by the world's finest hospitality groups."
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {clients.map((c) => (
              <div
                key={c}
                className="border border-ivory/10 p-6 text-ivory/80 hover:border-gold hover:text-ivory transition-colors"
              >
                <div className="text-[10px] tracking-[0.3em] uppercase text-gold-300 mb-1">
                  Project
                </div>
                <div className="font-serif text-lg">{c}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <FAQ
        limit={6}
        showHeading
      />

      <CallToAction
        title="Begin a Hôtel Or project today."
        subtitle="Brief us on your project — keys, opening date, references — and we'll return a programme outline within five working days."
        primary={{ label: 'Brief Our Team', href: '/request-quote' }}
        secondary={{ label: 'Download Programme', href: '/download-catalogue' }}
        image="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2200&q=85"
      />
    </>
  );
}
