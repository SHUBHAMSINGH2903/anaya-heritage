'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface CatalogueFormProps {
  catalogueLabel?: string;
}

export default function CatalogueForm({
  catalogueLabel = 'Master Catalogue 2026',
}: CatalogueFormProps) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="border border-gold/30 bg-gold-50 p-10 text-center">
        <CheckCircle2 size={32} className="text-gold-600 mx-auto mb-4" />
        <h3 className="font-serif text-2xl text-charcoal mb-2">
          Catalogue on its way.
        </h3>
        <p className="text-charcoal/65 max-w-md mx-auto">
          A download link for {catalogueLabel} has been sent to your inbox.
          Please check your spam folder if it does not arrive within ten minutes.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-7"
    >
      <div className="md:col-span-2">
        <label className="label-luxe">Catalogue</label>
        <select className="input-luxe bg-transparent" defaultValue={catalogueLabel}>
          <option>Master Catalogue 2026</option>
          <option>Atelier Noir Lookbook</option>
          <option>Maison Pastel Lookbook</option>
          <option>Terra Sustainable Range</option>
          <option>Hôtel Or Hospitality Programme</option>
          <option>Private Label Portfolio</option>
        </select>
      </div>
      <div>
        <label className="label-luxe">Full name *</label>
        <input required type="text" className="input-luxe" />
      </div>
      <div>
        <label className="label-luxe">Company / Studio *</label>
        <input required type="text" className="input-luxe" />
      </div>
      <div>
        <label className="label-luxe">Email *</label>
        <input required type="email" className="input-luxe" />
      </div>
      <div>
        <label className="label-luxe">Country *</label>
        <input required type="text" className="input-luxe" />
      </div>
      <div className="md:col-span-2 flex items-start gap-3">
        <input type="checkbox" required className="mt-1 accent-gold-600" />
        <span className="text-[12px] text-charcoal/60 leading-relaxed">
          I agree to receive the catalogue and seasonal updates from Anaya
          Heritage. You can unsubscribe at any time.
        </span>
      </div>
      <div className="md:col-span-2">
        <button
          type="submit"
          className="group inline-flex items-center gap-3 px-8 py-4 bg-gold-gradient text-charcoal text-[11px] tracking-[0.3em] uppercase font-medium hover:shadow-luxe transition-all duration-500"
        >
          Download Catalogue
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>
      </div>
    </form>
  );
}
