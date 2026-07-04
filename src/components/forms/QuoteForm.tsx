'use client';

import { useState } from 'react';
import { CheckCircle2, Upload } from 'lucide-react';
import { categories } from '@/data/categories';

export default function QuoteForm({
  prefillProduct,
}: {
  prefillProduct?: string;
}) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="border border-gold/30 bg-gold-50 p-10 text-center">
        <CheckCircle2 size={32} className="text-gold-600 mx-auto mb-4" />
        <h3 className="font-serif text-2xl text-charcoal mb-2">
          Quotation request received.
        </h3>
        <p className="text-charcoal/65 max-w-md mx-auto">
          Our trade desk will reply with an indicative price band and lead time
          within 48 working hours (IST). A formal proforma invoice follows the
          design-confirmation stage.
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
      className="space-y-10"
    >
      <fieldset>
        <legend className="text-[11px] tracking-[0.3em] uppercase text-gold-600 mb-6">
          1. Your Company
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          <div>
            <label className="label-luxe">Full name *</label>
            <input required type="text" className="input-luxe" />
          </div>
          <div>
            <label className="label-luxe">Company / Studio *</label>
            <input required type="text" className="input-luxe" />
          </div>
          <div>
            <label className="label-luxe">Country *</label>
            <input required type="text" className="input-luxe" />
          </div>
          <div>
            <label className="label-luxe">Business type</label>
            <select className="input-luxe bg-transparent">
              <option>Retailer / E-commerce</option>
              <option>Interior Designer</option>
              <option>Hospitality / Hotel Group</option>
              <option>Real Estate Developer</option>
              <option>Wholesale Distributor</option>
              <option>Press / Media</option>
            </select>
          </div>
          <div>
            <label className="label-luxe">Email *</label>
            <input required type="email" className="input-luxe" />
          </div>
          <div>
            <label className="label-luxe">Phone / WhatsApp</label>
            <input type="tel" className="input-luxe" />
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-[11px] tracking-[0.3em] uppercase text-gold-600 mb-6">
          2. Your Requirement
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          <div>
            <label className="label-luxe">Product category *</label>
            <select required className="input-luxe bg-transparent">
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-luxe">Product / Reference</label>
            <input
              type="text"
              className="input-luxe"
              defaultValue={prefillProduct ?? ''}
              placeholder="e.g. Mirage Ivory or your sketch reference"
            />
          </div>
          <div>
            <label className="label-luxe">Indicative quantity *</label>
            <input required type="text" placeholder="e.g. 50 pcs / 800 sqm" className="input-luxe" />
          </div>
          <div>
            <label className="label-luxe">Target sizes</label>
            <input type="text" placeholder="e.g. 8×10 ft, 9×12 ft" className="input-luxe" />
          </div>
          <div>
            <label className="label-luxe">Required delivery month</label>
            <input type="text" placeholder="e.g. October 2026" className="input-luxe" />
          </div>
          <div>
            <label className="label-luxe">Preferred Incoterm</label>
            <select className="input-luxe bg-transparent">
              <option>FOB Mundra / Nhava Sheva</option>
              <option>CIF</option>
              <option>DDP</option>
              <option>Ex-Works</option>
              <option>Not sure</option>
            </select>
          </div>
        </div>

        <div className="mt-6">
          <label className="label-luxe">Project brief</label>
          <textarea
            rows={5}
            className="textarea-luxe"
            placeholder="Materials, colour palette, customisation, certifications required, target retail price, etc."
          />
        </div>

        <div className="mt-6">
          <label className="label-luxe">Attach moodboard / CAD (optional)</label>
          <div className="border border-dashed border-charcoal/20 p-6 text-center text-[12px] text-charcoal/50 hover:border-gold/50 transition-colors cursor-pointer">
            <Upload size={20} className="mx-auto mb-2 text-gold-600" />
            Drop files here, or click to upload — PDF, JPG, PNG, AI, DWG (max 25MB)
          </div>
        </div>
      </fieldset>

      <div className="flex items-start gap-3">
        <input type="checkbox" required className="mt-1 accent-gold-600" />
        <span className="text-[12px] text-charcoal/60 leading-relaxed">
          I confirm this is a B2B inquiry and agree to be contacted by Anaya
          Heritage&apos;s trade desk regarding this quotation request.
        </span>
      </div>

      <button
        type="submit"
        className="group inline-flex items-center gap-3 px-10 py-4 bg-gold-gradient text-charcoal text-[11px] tracking-[0.3em] uppercase font-medium hover:shadow-luxe transition-all duration-500"
      >
        Send Quotation Request
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </button>
    </form>
  );
}
