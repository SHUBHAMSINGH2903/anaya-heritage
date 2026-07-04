import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ChevronRight, Clock, User } from 'lucide-react';
import Container from '@/components/ui/Container';
import Newsletter from '@/components/sections/Newsletter';
import CallToAction from '@/components/sections/CallToAction';
import { blogPosts, blogMap } from '@/data/blog';
import { buildMetadata } from '@/lib/seo';
import { formatDate } from '@/lib/utils';

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return blogPosts.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = blogMap[params.slug];
  if (!post) {
    return buildMetadata({
      title: 'Journal Not Found',
      path: `/blog/${params.slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    image: post.cover,
    path: `/blog/${post.slug}`,
  });
}

export default function BlogPostPage({ params }: PageProps) {
  const post = blogMap[params.slug];
  if (!post) notFound();
  const more = blogPosts.filter((b) => b.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article className="pt-32 lg:pt-40 pb-20 bg-ivory">
        <Container size="md">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-charcoal/55 mb-10"
          >
            <Link href="/" className="hover:text-gold-600">Home</Link>
            <ChevronRight size={12} />
            <Link href="/blog" className="hover:text-gold-600">Journal</Link>
            <ChevronRight size={12} />
            <span className="text-gold-600 truncate max-w-[280px]">{post.title}</span>
          </nav>

          <div className="text-center">
            <div className="text-[11px] tracking-[0.3em] uppercase text-gold-600">
              {post.category}
            </div>
            <h1 className="h-display mt-4 text-balance max-w-3xl mx-auto">
              {post.title}
            </h1>
            <p className="mt-6 text-[16px] text-charcoal/65 leading-relaxed max-w-2xl mx-auto text-balance">
              {post.excerpt}
            </p>
            <div className="mt-8 flex items-center justify-center gap-6 text-[11px] tracking-[0.25em] uppercase text-charcoal/55">
              <span className="flex items-center gap-1.5">
                <User size={11} /> {post.author}
              </span>
              <span>{formatDate(post.date)}</span>
              <span className="flex items-center gap-1.5">
                <Clock size={11} /> {post.readTime}
              </span>
            </div>
          </div>
        </Container>

        <Container className="mt-16">
          <div className="relative aspect-[16/9] max-w-5xl mx-auto overflow-hidden">
            <Image
              src={post.cover}
              alt={post.title}
              fill
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
            />
          </div>
        </Container>

        <Container size="sm" className="mt-16">
          <div className="prose-luxe space-y-6">
            {post.content.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'font-serif text-2xl text-charcoal leading-relaxed first-letter:font-serif first-letter:text-6xl first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85] first-letter:text-gold-600'
                    : 'text-[16px] text-charcoal/75 leading-relaxed'
                }
              >
                {p}
              </p>
            ))}
          </div>

          <div className="gold-rule my-16" />

          <footer className="text-center">
            <div className="text-[10px] tracking-[0.3em] uppercase text-charcoal/45 mb-2">
              Words by
            </div>
            <div className="font-serif text-xl text-charcoal">{post.author}</div>
          </footer>
        </Container>
      </article>

      {/* More journals */}
      <section className="py-24 bg-ivory-100">
        <Container>
          <div className="flex items-end justify-between mb-12">
            <h2 className="h-sub">More from the journal</h2>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-charcoal hover:text-gold-600 transition-colors"
            >
              All journals <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-12">
            {more.map((b) => (
              <Link
                key={b.slug}
                href={`/blog/${b.slug}`}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden mb-4">
                  <Image
                    src={b.cover}
                    alt={b.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1500ms] ease-luxe group-hover:scale-110"
                  />
                </div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-gold-600 mb-1.5">
                  {b.category}
                </div>
                <h3 className="font-serif text-xl text-charcoal group-hover:text-gold-700 transition-colors">
                  {b.title}
                </h3>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <Newsletter />

      <CallToAction
        title="Begin a project with our atelier."
        primary={{ label: 'Request a Quote', href: '/request-quote' }}
        secondary={{ label: 'Contact', href: '/contact' }}
      />
    </>
  );
}
