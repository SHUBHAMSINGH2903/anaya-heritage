import type { FaqItem } from '@/types';

export const faqs: FaqItem[] = [
  {
    group: 'Ordering',
    question: 'What is your minimum order quantity (MOQ)?',
    answer:
      'For our in-line collections, MOQ begins at 25 pieces per design across sizes. For private-label or fully custom programmes, MOQ varies by craft — typically 50–200 pieces. Sampling has no MOQ.',
  },
  {
    group: 'Ordering',
    question: 'Do you offer custom designs and sizes?',
    answer:
      'Yes. Approximately 70% of our business is bespoke. Share a moodboard, CAD, or photograph and our design studio will return a tech-pack, hand-painted strike-off, and price within 7–10 business days.',
  },
  {
    group: 'Production',
    question: 'How long does production take?',
    answer:
      'Hand-tufted rugs: 6–10 weeks. Hand-knotted heirlooms: 5–11 months. Décor and flat weaves: 2–8 weeks. Lead times shorten with our Hôtel Or hospitality programme.',
  },
  {
    group: 'Production',
    question: 'What certifications do you carry?',
    answer:
      'GoodWeave (child-labour-free), Care & Fair, ISO 9001:2015 (quality), ISO 14001 (environment), and Sedex/SMETA social audit. Certificates ship with every consignment.',
  },
  {
    group: 'Sampling',
    question: 'How do I request samples?',
    answer:
      'Submit our sampling form with your design brief. We send wool yarn dips, hand-painted strike-offs (24"x24" or full-size), and finished poof samples for materials. Sample fee is credited against your first production order.',
  },
  {
    group: 'Logistics',
    question: 'Which Incoterms and ports do you ship from?',
    answer:
      'FOB Mundra & Nhava Sheva, CIF, DDP, and Ex-Works. We work with DHL, Maersk, FedEx, and CHA partners in 80+ countries with consolidated container, LCL, and air-freight options.',
  },
  {
    group: 'Logistics',
    question: 'Do you handle customs paperwork and duties?',
    answer:
      'Yes — our logistics desk prepares commercial invoices, packing lists, certificates of origin (Form A / GSP), and assists with HS classification. We can ship DDP into the EU, UK, US, and GCC.',
  },
  {
    group: 'Payment',
    question: 'What payment terms do you accept?',
    answer:
      'TT (wire transfer), L/C at sight, and escrow. Standard terms are 30% advance and 70% against shipping documents. Long-standing partners enjoy open-account terms.',
  },
  {
    group: 'Sustainability',
    question: 'How do you ensure ethical production?',
    answer:
      'Every loom partner is GoodWeave-inspected. We pay fair, gender-equal piece-rates audited by Sedex SMETA. 100% of our hand-knotted output is traceable to a named workshop.',
  },
];

export const faqGroups = Array.from(new Set(faqs.map((f) => f.group ?? '')));
