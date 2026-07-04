import type { Metadata } from 'next';
import Image from 'next/image';
import { FileText } from 'lucide-react';
import Container from '@/components/ui/Container';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import CatalogueForm from '@/components/forms/CatalogueForm';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Download Catalogue — Master Catalogue 2026 & Lookbooks',
  description:
    'Download the Anaya Heritage Master Catalogue 2026 and our six collection lookbooks — Atelier Noir, Maison Pastel, Sutra, Terra, Hôtel Or, and Private Label.',
  path: '/download-catalogue',
});

const catalogues = [
  {
    name: 'Master Catalogue 2026',
    pages: '248 pages',
    desc: 'Our complete 2026 offering — rugs, brass, marble, wood, ceramic — with specifications, MOQs, and lead times.',
    img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Atelier Noir Lookbook',
    pages: '64 pages',
    desc: 'The complete moody-noir collection — hand-knotted, hand-tufted, brass, and Marquina marble.',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Maison Pastel Lookbook',
    pages: '52 pages',
    desc: 'Soft palettes, viscose-and-wool tufting, painterly designs, and breathable classics.',
    img: 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Terra Sustainable Range',
    pages: '38 pages',
    desc: 'Jute, recycled cotton, and plant-dyed wool — our most sustainable line.',
    img: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Hôtel Or Hospitality Programme',
    pages: '72 pages',
    desc: 'Contract-grade specifications, case studies, and the Hôtel Or service model.',
    img: 'https://images.unsplash.com/photo-1564540583246-934409427776?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Private Label Portfolio',
    pages: '56 pages',
    desc: 'Branded packaging, lifestyle photography, and case studies from 32 retail partners.',
    img: 'https://images.unsplash.com/photo-1611967164521-abae8fba4668?auto=format&fit=crop&w=900&q=80',
  },
];

export default function DownloadCataloguePage() {
  return (
    <>
      <PageHero
        eyebrow="Download Catalogue"
        title="The Anaya Heritage 2026 Library."
        subtitle="Six catalogues — one master, five collection-focused. Each is a high-resolution PDF, available for direct download after a short trade-verification."
        image="https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=2200&q=85"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/private-label' },
          { label: 'Download Catalogue' },
        ]}
        height="sm"
      />

      {/* Catalogue grid */}
      <section className="py-20 lg:py-28 bg-ivory">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="The Library"
            title="Six 2026 catalogues."
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {catalogues.map((c) => (
              <article key={c.name} className="group">
                <div className="relative aspect-[3/4] overflow-hidden bg-beige-50 shadow-luxe">
                  <Image
                    src={c.img}
                    alt={c.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1500ms] ease-luxe group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-ivory">
                    <span className="text-[10px] tracking-[0.3em] uppercase">
                      {c.pages}
                    </span>
                    <FileText size={16} />
                  </div>
                </div>
                <h3 className="mt-5 font-serif text-xl text-charcoal">{c.name}</h3>
                <p className="mt-2 text-[14px] text-charcoal/60 leading-relaxed">
                  {c.desc}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Form */}
      <section className="py-20 lg:py-28 bg-ivory-100">
        <Container size="md">
          <SectionHeading
            eyebrow="Receive the PDF"
            title="A trade-only download."
            subtitle="Catalogues are reserved for trade partners. A short verification helps us ensure our catalogues stay with retailers, designers, hospitality groups, and developers."
            className="mb-10"
          />
          <CatalogueForm />
        </Container>
      </section>
    </>
  );
}
