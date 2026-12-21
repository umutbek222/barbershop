import { INSTAGRAM_URL, SETTINGS, WHATSAPP_URL, telHref } from '../data/barbershop';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-[#0B0B0C] border-t border-[#F5F5F5]/10 py-10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#9A9A9A]">
          <Logo />
          <span aria-hidden="true">·</span>
          <span>{SETTINGS.addressFull}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{SETTINGS.workHours}</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[13px] text-[#9A9A9A]">
          <a href="#services" className="hover:text-[#F5F5F5] transition-colors">
            Кызматтар
          </a>
          <a href="#masters" className="hover:text-[#F5F5F5] transition-colors">
            Усталар
          </a>
          <a href={telHref(SETTINGS.phone)} className="font-mono tabular-nums hover:text-[#F5F5F5] transition-colors">
            {SETTINGS.phoneDisplay}
          </a>
          {WHATSAPP_URL && (
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#F5F5F5] transition-colors">
              WhatsApp
            </a>
          )}
          {INSTAGRAM_URL && (
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#F5F5F5] transition-colors">
              Instagram
            </a>
          )}
          <span>© {new Date().getFullYear()} MEN SPACE</span>
        </div>
      </div>
    </footer>
  );
}
