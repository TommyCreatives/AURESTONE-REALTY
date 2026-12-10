type MarkProps = { color?: string; className?: string };

export function Mark({ color = '#DBB77E', className }: MarkProps) {
  return (
    <svg viewBox="0 0 200 172" className={className} fill="none" aria-hidden="true">
      <g stroke={color} strokeWidth={12} strokeLinejoin="miter" strokeMiterlimit={10}>
        <polyline data-draw points="14,160 14,76 100,20 186,76 186,160" />
        <line data-draw x1="8" y1="160" x2="76" y2="160" />
        <line data-draw x1="150" y1="160" x2="192" y2="160" />
        <polyline data-draw points="62,132 100,54 138,132" />
        <line data-draw x1="73.7" y1="108" x2="126.3" y2="108" />
        <line data-draw x1="138" y1="132" x2="151.6" y2="160" />
      </g>
      <polygon className="pl-fill" points="40,44 40,20 58,9 58,33" fill={color} />
    </svg>
  );
}

type LogoProps = { variant?: 'horizontal' | 'stacked'; onDark?: boolean; className?: string };

export default function Logo({ variant = 'horizontal', onDark = true, className = '' }: LogoProps) {
  const mark = onDark ? '#DBB77E' : '#0B0B0B';
  const word = onDark ? 'text-ivory' : 'text-ink';
  const sub = onDark ? 'text-gold' : 'text-gold-deep';
  const stacked = variant === 'stacked';
  return (
    <span className={`inline-flex ${stacked ? 'flex-col items-center gap-3' : 'items-center gap-4'} ${className}`}>
      <Mark color={mark} className={stacked ? 'h-16 w-auto' : 'h-9 w-auto'} />
      <span className={`flex flex-col ${stacked ? 'items-center' : 'items-start'} leading-none`}>
        <span className={`font-serif text-[1.35rem] font-semibold tracking-wordmark ${word}`}>AURESTONE</span>
        <span className={`mt-1.5 font-label text-[0.55rem] font-medium tracking-[0.5em] ${sub}`}>REALTY</span>
      </span>
    </span>
  );
}
