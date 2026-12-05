import { cn } from '@/lib/utils';

export function Logo({
  variant = 'dark',
  className = '',
}: {
  variant?: 'dark' | 'light';
  className?: string;
}) {
  const textColor = variant === 'light' ? 'text-white' : 'text-navy-900';
  const subColor = variant === 'light' ? 'text-navy-200' : 'text-navy-500';
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <LogoMark className="h-9 w-9 shrink-0" />
      <div className="flex flex-col leading-none">
        <span className={cn('font-display text-lg font-extrabold tracking-tight', textColor)}>
          Meridian
        </span>
        <span className={cn('text-[10px] font-semibold uppercase tracking-[0.22em]', subColor)}>
          Express
        </span>
      </div>
    </div>
  );
}

export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lg-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff7d36" />
          <stop offset="100%" stopColor="#e64a06" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="#0a1429" />
      <path d="M9 13h14l-3 6H13z" fill="url(#lg-mark)" />
      <path d="M13 21h14l-3 6H17z" fill="#ff7d36" opacity="0.85" />
      <path d="M17 29h14l-3 6H21z" fill="#ffffff" opacity="0.9" />
    </svg>
  );
}
