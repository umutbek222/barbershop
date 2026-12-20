import { SETTINGS, telHref } from '../data/barbershop';

export function Footer() {
  return (
    <footer className="bg-[#0B0B0C] border-t border-[#F4F1EA]/10 py-10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#A6A29A]">
          <span className="font-display text-lg font-semibold tracking-[0.12em] text-[#F4F1EA]">
            УСТА
          </span>
          <span aria-hidden="true">·</span>
          <span>{SETTINGS.addressFull}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{SETTINGS.workHours}</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[13px] text-[#A6A29A]">
          <a href="#services" className="hover:text-[#F4F1EA] transition-colors">
            Кызматтар
          </a>
          <a href="#masters" className="hover:text-[#F4F1EA] transition-colors">
            Усталар
          </a>
          <a href={telHref(SETTINGS.phone)} className="font-mono tabular-nums hover:text-[#F4F1EA] transition-colors">
            {SETTINGS.phoneDisplay}
          </a>
          <span>© {new Date().getFullYear()} УСТА</span>
        </div>
      </div>
    </footer>
  );
}
