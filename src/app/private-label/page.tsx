import type { Metadata } from 'next';
import Image from 'next/image';
import { Brush, FileText, Layers, Package, Palette, Truck } from 'lucide-react';
import Container from '@/components/ui/Container';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import CallToAction from '@/components/sections/CallToAction';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Private Label — Your Brand, Our Craft',
  description:
    'Launch a private-label rug & home décor line with Anaya Heritage. Custom design, hangtags, packaging, photography, drop-ship logistics — turnkey or à la carte.',
  path: '/private-label',
});

const services = [
  {
    icon: Palette,
    t: 'Design Development',
    d: 'In-house studio of 14 designers translates your moodboard, CAD, or sketch into manufacturable tech-packs and hand-painted strike-offs.',
  },
  {
    icon: Layers,
    t: 'Custom Sampling',
    d: 'Yarn dips, 24×24" strike-offs, full-size samples — produced in 2–6 weeks, sample fee credited on first PO.',
  },
  {
    icon: FileText,
    t: 'Brand & Packaging',
    d: 'Custom hangtags, care cards, certifications, branded sleeves, white-glove gift boxes — designed in our New Delhi studio.',
  },
  {
    icon: Brush,
    t: 'Lifestyle Photography',
    d: 'In-studio still life and styled lifestyle photography on bone, beige, and noir sets — full image rights transferred to you.',
  },
  {
    icon: Package,
    t: 'Production at Scale',
    d: 'MOQs from 25 pieces per SKU. Programmed sizing, colourways, and packaging across multiple production runs.',
  },
  {
    icon: Truck,
    t: 'Drop-ship Logistics',
    d: 'FOB, DDP, or pick-and-pack drop-ship direct to your end customer in 60+ countries.',
  },
];

const moqTable = [
  { c: 'Hand-knotted rugs', moq: '25 pcs / design', lead: '5–11 mo' },
  { c: 'Hand-tufted rugs', moq: '50 pcs / design', lead: '8–12 wk' },
  { c: 'Flat-weave & jute', moq: '100 pcs / design', lead: '6–10 wk' },
  { c: 'Brass décor', moq: '50 pcs / SKU', lead: '4–8 wk' },
  { c: 'Marble décor', moq: '50 pcs / SKU', lead: '4–8 wk' },
  { c: 'Wooden & ceramic', moq: '100 pcs / SKU', lead: '4–8 wk' },
];

export default function PrivateLabelPage() {
  return (
    <>
      <PageHero
        eyebrow="Private Label"
        title="Your brand. Our craft. A turnkey partnership."
        subtitle="From a single SKU to a fifty-piece capsule — Anaya Heritage operates as your white-label atelier, photography studio, and logistics partner under one roof."
        image="https://images.unsplash.com/photo-1611967164521-abae8fba4668?auto=format&fit=crop&w=2200&q=85"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/private-label' },
          { label: 'Private Label' },
        ]}
      />

      {/* Intro stats */}
      <section className="py-24 lg:py-32 bg-ivory">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <div className="lg:col-span-7 relative aspect-[5/4] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1800&q=85"
                alt="Custom branded packaging being prepared in the Anaya studio"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="A Studio behind your Studio"
                title="One partner, six services, zero compromise."
                subtitle="80+ luxury retailers in 32 countries trust Anaya Heritage to ghost-produce their owned-brand collections — at a craft-grade quality and a wholesale-grade margin."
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
            eyebrow="Six Services, One Quote"
            title="A turnkey programme — or à la carte."
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-charcoal/10">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.t} className="bg-ivory p-8">
                  <Icon size={28} strokeWidth={1.4} className="text-gold-600 mb-5" />
                  <h3 className="font-serif text-xl text-charcoal mb-2">{s.t}</h3>
                  <p className="text-[14px] text-charcoal/65 leading-relaxed">
                    {s.d}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* MOQ table */}
      <section className="py-24 lg:py-32 bg-ivory">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Minimums & Lead Times"
            title="Transparent MOQs, no surprises."
            className="mb-12"
          />
          <div className="max-w-3xl mx-auto border border-charcoal/10">
            <div className="grid grid-cols-3 bg-charcoal text-ivory text-[11px] tracking-[0.25em] uppercase">
              <div className="px-6 py-4">Category</div>
              <div className="px-6 py-4">MOQ</div>
              <div className="px-6 py-4">Lead Time</div>
            </div>
            {moqTable.map((r, i) => (
              <div
                key={r.c}
                className={`grid grid-cols-3 text-[14px] ${
                  i % 2 === 0 ? 'bg-ivory' : 'bg-beige-50'
                }`}
              >
                <div className="px-6 py-4 text-charcoal">{r.c}</div>
                <div className="px-6 py-4 text-charcoal/70">{r.moq}</div>
                <div className="px-6 py-4 text-charcoal/70">{r.lead}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-[12px] text-charcoal/45 mt-6">
            Smaller MOQs available for long-standing partners and seasonal capsules.
          </p>
        </Container>
      </section>

      <CallToAction
        title="Launch a private-label line with Anaya."
        subtitle="Share your brand brief, target customer, and category. We'll return a private-label programme proposal within 7 working days."
        primary={{ label: 'Start a Brief', href: '/request-quote' }}
        secondary={{ label: 'Download Portfolio', href: '/download-catalogue' }}
        image="https://images.unsplash.com/photo-1611967164521-abae8fba4668?auto=format&fit=crop&w=2200&q=85"
      />
    </>
  );
}
