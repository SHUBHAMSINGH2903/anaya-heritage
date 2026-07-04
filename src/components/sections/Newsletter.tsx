'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Container from '@/components/ui/Container';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <section className="relative py-24 lg:py-32 bg-beige-50 overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none" />
      <Container size="md" className="relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="eyebrow justify-center">The Atelier Letter</span>
          <h2 className="h-section mt-4 text-balance">
            Receive our seasonal lookbook,
            <span className="block italic text-gradient-gold">delivered first.</span>
          </h2>
          <p className="mt-5 text-charcoal/65 text-balance">
            New collections, behind-the-loom journals, and trade-only previews —
            arrive in your inbox once a month, never more.
          </p>

          {done ? (
            <div className="mt-10 inline-flex items-center gap-2 text-gold-700">
              <CheckCircle2 size={18} /> Thank you — you&apos;re on the list.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email) setDone(true);
              }}
              className="mt-10 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <input
                type="email"
                required
                placeholder="your@studio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent border-b border-charcoal/25 px-0 py-3 text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-gold transition-colors text-center sm:text-left"
              />
              <button
                type="submit"
                className="px-7 py-3 bg-charcoal text-ivory text-[11px] tracking-[0.3em] uppercase hover:bg-gold-gradient hover:text-charcoal transition-all duration-500"
              >
                Subscribe
              </button>
            </form>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
