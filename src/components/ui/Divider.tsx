import { cn } from '@/lib/utils';

export default function Divider({
  className,
  variant = 'gold',
}: {
  className?: string;
  variant?: 'gold' | 'hair';
}) {
  if (variant === 'hair') {
    return <div className={cn('hairline', className)} />;
  }
  return <div className={cn('gold-rule', className)} />;
}
