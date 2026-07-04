import Link from 'next/link';
import Container from '@/components/ui/Container';

export default function NotFound() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-ivory overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px gold-rule"
      />
      <Container className="text-center">
        <span className="eyebrow justify-center">Error 404</span>
        <h1 className="h-display mt-4">
          A page out of <span className="italic text-gradient-gold">our weave.</span>
        </h1>
        <p className="mt-6 text-charcoal/65 max-w-md mx-auto text-balance">
          The thread you followed has unravelled. Return home, or explore our
          collections to begin again.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-charcoal text-ivory text-[11px] tracking-[0.3em] uppercase hover:bg-gold-gradient hover:text-charcoal transition-all duration-500"
          >
            Return Home
          </Link>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-charcoal text-charcoal text-[11px] tracking-[0.3em] uppercase hover:bg-charcoal hover:text-ivory transition-colors"
          >
            View Collections
          </Link>
        </div>
      </Container>
    </section>
  );
}
