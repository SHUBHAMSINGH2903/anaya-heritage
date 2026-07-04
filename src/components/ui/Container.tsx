import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'react';

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'full';
}

export default function Container({
  className,
  size = 'lg',
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto px-6 sm:px-8 lg:px-12 xl:px-16',
        size === 'sm' && 'max-w-[860px]',
        size === 'md' && 'max-w-[1100px]',
        size === 'lg' && 'max-w-[1440px]',
        size === 'full' && 'max-w-none',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
