import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Clock4, FileCheck2, FileText, Mail } from 'lucide-react';
import Container from '@/components/ui/Container';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import RequestQuoteForm from './RequestQuoteForm';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Request a Quote — B2B Trade Inquiry',
  description:
    'Request a B2B quotation from Anaya Heritage — indicative pricing, lead times, and sample availability within 48 working hours.',
  path: '/request-quote',
});

const steps = [
  { i: FileText, t: 'You brief us', d: 'Share your category, quantity, sizes, and (optionally) a moodboard or CAD.' },
  { i: Clock4, t: '48 hrs', d: 'Our trade desk returns an indicative price band, lead time, and sample plan.' },
  { i: FileCheck2, t: 'Sampling', d: 'Hand-painted strike-offs and yarn dips shipped within 14 days; sample fee credited on PO.' },
  { i: Mail, t: 'Proforma PO', d: 'On design lock, you receive a proforma invoice with TT or L/C payment terms.' },
];

export default function RequestQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Request a Quote"
        title="A structured quotation, in 48 working hours."
        subtitle="Tell us what you need, in your own words. Our trade desk responds with an indicative price band, lead time, and sample plan — every time, within 48 working hours."
        image="https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?auto=format&fit=crop&w=2200&q=85"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/private-label' },
          { label: 'Request a Quote' },
        ]}
        height="sm"
      />

      {/* Steps */}
      <section className="py-20 lg:py-24 bg-ivory">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="The Process"
            title="From inquiry to proforma — four quiet steps."
            className="mb-12"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-charcoal/10">
            {steps.map((s, i) => {
              const Icon = s.i;
              return (
                <div key={s.t} className="bg-ivory p-8">
                  <div className="text-[10px] tracking-[0.3em] uppercase text-gold-600 mb-3">
                    Step {String(i + 1).padStart(2, '0')}
                  </div>
                  <Icon size={26} strokeWidth={1.4} className="text-charcoal mb-4" />
                  <h3 className="font-serif text-xl text-charcoal mb-2">{s.t}</h3>
                  <p className="text-[13px] text-charcoal/65 leading-relaxed">{s.d}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Form */}
      <section className="py-20 lg:py-28 bg-ivory-100">
        <Container size="md">
          <SectionHeading
            eyebrow="Project Brief"
            title="Tell us about your project."
            subtitle="The more detail you share, the more accurate our first quote will be — but we&apos;re happy to start with a sketch or a sentence."
            className="mb-12"
          />
          <Suspense fallback={<div className="py-24 text-center text-charcoal/40">Loading form…</div>}>
            <RequestQuoteForm />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
