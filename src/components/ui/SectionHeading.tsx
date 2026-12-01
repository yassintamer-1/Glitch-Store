interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'center', light }: Props) {
  const center = align === 'center';
  return (
    <div className={`mb-12 ${center ? 'text-center' : 'text-start'}`}>
      {eyebrow && <p className={`text-xs font-semibold tracking-[0.25em] uppercase mb-3 ${light ? 'text-white/60' : 'text-muted'}`}>{eyebrow}</p>}
      <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.05] ${light ? 'text-white' : 'text-primary'}`}>{title}</h2>
      {subtitle && <p className={`mt-4 max-w-2xl text-base sm:text-lg ${center ? 'mx-auto' : ''} ${light ? 'text-white/70' : 'text-muted'}`}>{subtitle}</p>}
    </div>
  );
}
