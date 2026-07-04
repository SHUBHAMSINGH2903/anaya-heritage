import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'gold' | 'outline' | 'ghost' | 'light';

interface CommonProps {
  variant?: Variant;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-charcoal text-ivory border border-charcoal hover:bg-transparent hover:text-charcoal',
  gold: 'bg-gold-gradient text-charcoal border border-gold-500/40 hover:shadow-luxe',
  outline:
    'bg-transparent text-charcoal border border-charcoal/30 hover:bg-charcoal hover:text-ivory hover:border-charcoal',
  ghost: 'bg-transparent text-charcoal hover:text-gold-600',
  light:
    'bg-ivory text-charcoal border border-ivory/0 hover:bg-transparent hover:text-ivory hover:border-ivory',
};

const baseClass =
  'group relative inline-flex items-center justify-center gap-3 px-7 py-3.5 text-[11px] tracking-[0.28em] uppercase font-medium transition-all duration-500 ease-luxe overflow-hidden';

export function ButtonLink({
  href,
  variant = 'primary',
  withArrow = false,
  children,
  className,
  ...props
}: CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const external = /^https?:/.test(href);
  const Cmp: any = external ? 'a' : Link;
  return (
    <Cmp
      href={href}
      className={cn(baseClass, variantClasses[variant], className)}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      {...props}
    >
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight
          size={14}
          className="transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </Cmp>
  );
}

export function Button({
  variant = 'primary',
  withArrow = false,
  children,
  className,
  ...props
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(baseClass, variantClasses[variant], className)}
      {...props}
    >
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight
          size={14}
          className="transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </button>
  );
}
