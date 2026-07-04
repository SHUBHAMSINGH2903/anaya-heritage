import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

export default function Badge({
  children,
  variant = 'default',
  className,
}: {
  children: ReactNode;
  variant?: 'default' | 'gold' | 'dark';
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 text-[10px] tracking-[0.25em] uppercase font-medium border',
        variant === 'default' &&
          'border-charcoal/15 bg-ivory text-charcoal/70',
        variant === 'gold' &&
          'border-gold/40 bg-gold/10 text-gold-600',
        variant === 'dark' &&
          'border-ivory/20 bg-charcoal/90 text-ivory',
        className
      )}
    >
      {children}
    </span>
  );
}
