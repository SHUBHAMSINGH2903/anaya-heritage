import Link from 'next/link';
import Container from '@/components/ui/Container';

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center">
      <Container className="text-center">
        <span className="eyebrow justify-center">404</span>
        <h1 className="h-section mt-4">This journal entry is no longer available.</h1>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 mt-8 px-7 py-3.5 border border-charcoal text-charcoal text-[11px] tracking-[0.3em] uppercase hover:bg-charcoal hover:text-ivory transition-colors"
        >
          Back to journal
        </Link>
      </Container>
    </section>
  );
}
