import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
      {eyebrow && (
        <span
          className={cn(
            'inline-block text-xs font-bold uppercase tracking-[0.2em]',
            light ? 'text-accent-300' : 'text-accent-600',
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          'font-display mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl',
          light ? 'text-white' : 'text-navy-900',
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn('mt-4 text-base leading-relaxed sm:text-lg', light ? 'text-navy-200' : 'text-navy-600')}>
          {description}
        </p>
      )}
    </div>
  );
}
