'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="border border-gold/30 bg-gold-50 p-10 text-center">
        <CheckCircle2 size={32} className="text-gold-600 mx-auto mb-4" />
        <h3 className="font-serif text-2xl text-charcoal mb-2">Thank you.</h3>
        <p className="text-charcoal/65 max-w-md mx-auto">
          Your message has reached our trade desk. We typically reply within four
          working hours (IST).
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
      <div>
        <label className="label-luxe">First name *</label>
        <input required type="text" className="input-luxe" />
      </div>
      <div>
        <label className="label-luxe">Last name *</label>
        <input required type="text" className="input-luxe" />
      </div>
      <div>
        <label className="label-luxe">Company / Studio</label>
        <input type="text" className="input-luxe" />
      </div>
      <div>
        <label className="label-luxe">Country *</label>
        <input required type="text" className="input-luxe" />
      </div>
      <div>
        <label className="label-luxe">Email *</label>
        <input required type="email" className="input-luxe" />
      </div>
      <div>
        <label className="label-luxe">Phone / WhatsApp</label>
        <input type="tel" className="input-luxe" />
      </div>
      <div className="md:col-span-2">
        <label className="label-luxe">I am interested in</label>
        <select className="input-luxe bg-transparent">
          <option>A general inquiry</option>
          <option>Hand-knotted rugs</option>
          <option>Hand-tufted rugs</option>
          <option>Flat-weave & natural fibres</option>
          <option>Décor (brass, marble, wood, ceramic)</option>
          <option>Private-label programme</option>
          <option>Hospitality project</option>
          <option>Sourcing services</option>
          <option>Press / media</option>
        </select>
      </div>
      <div className="md:col-span-2">
        <label className="label-luxe">Tell us about your project</label>
        <textarea
          rows={6}
          className="textarea-luxe"
          placeholder="Brief, MOQ estimate, target markets, deadlines, references…"
        />
      </div>
      <div className="md:col-span-2 flex items-start gap-3">
        <input type="checkbox" required className="mt-1 accent-gold-600" />
        <span className="text-[12px] text-charcoal/60 leading-relaxed">
          I agree to be contacted about my inquiry and accept the privacy policy.
          Anaya Heritage will never share your details with third parties.
        </span>
      </div>
      <div className="md:col-span-2">
        <button
          type="submit"
          className="group inline-flex items-center gap-3 px-8 py-4 bg-charcoal text-ivory text-[11px] tracking-[0.3em] uppercase hover:bg-gold-gradient hover:text-charcoal transition-all duration-500"
        >
          Send Inquiry
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>
      </div>
    </form>
  );
}
