import type { ReactNode } from 'react';

type BtnProps = {
  children: ReactNode;
  variant?: 'dark' | 'light' | 'solid' | 'outline';
  onClick?: () => void;
  href?: string;
  className?: string;
  wide?: boolean;
};

const variants = {
  // Полупрозрачные кнопки поверх фото
  dark: 'bg-[#171A20]/80 text-white hover:bg-[#171A20] backdrop-blur-sm',
  light: 'bg-[#F4F4F4]/70 text-[#171A20] hover:bg-[#F4F4F4] backdrop-blur-sm',
  // Кнопки на светлом фоне
  solid: 'bg-[#171A20] text-white hover:bg-[#393C41]',
  outline: 'bg-transparent text-[#171A20] shadow-[inset_0_0_0_2px_#171A20] hover:bg-[#171A20] hover:text-white',
};

export function Btn({ children, variant = 'solid', onClick, href, className = '', wide }: BtnProps) {
  const cls = `inline-flex items-center justify-center gap-2 min-h-[40px] px-6 rounded-[4px] text-[14px] font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E6AE1] ${
    wide ? 'w-full sm:w-[264px]' : ''
  } ${variants[variant]} ${className}`;
  if (href) {
    const external = href.startsWith('http');
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
      <h2 className="font-display text-[32px] sm:text-[40px] font-medium leading-[1.15] text-[#171A20]">{title}</h2>
      {subtitle && <p className="mt-3 text-[15px] leading-[1.6] text-[#5C5E62]">{subtitle}</p>}
    </div>
  );
}

type PanelProps = {
  id?: string;
  image: string;
  alt: string;
  title?: string;
  subtitle?: ReactNode;
  stats?: { value: string; label: string }[];
  children: ReactNode;
  priority?: boolean;
};

/** Полноэкранный блок с фото: заголовок сверху, кнопки снизу. */
export function Panel({ id, image, alt, title, subtitle, stats, children, priority }: PanelProps) {
  return (
    <section id={id} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-[#171A20]">
      <img
        src={image}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/60"
      />
      <div className="relative h-full flex flex-col items-center justify-between text-center px-6 pt-[18vh] pb-10 sm:pb-14">
        <div>
          {title && (
            <h2 className="font-display text-[40px] sm:text-[52px] font-medium leading-[1.1] text-white text-balance">
              {title}
            </h2>
          )}
          {subtitle && <div className="mt-2 text-[15px] sm:text-[16px] text-white/90">{subtitle}</div>}
        </div>
        <div className="w-full flex flex-col items-center gap-8">
          {stats && (
            <dl className="hidden sm:flex items-start justify-center gap-12 lg:gap-16 text-white">
              {stats.map((s) => (
                <div key={s.label} className="text-center flex flex-col-reverse">
                  <dt className="mt-1.5 text-[13px] text-white/80">{s.label}</dt>
                  <dd className="text-[26px] font-medium leading-none">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">{children}</div>
        </div>
      </div>
    </section>
  );
}
