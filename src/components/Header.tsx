import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Logo } from './Logo';
import { LangSwitcher, useI18n, type UIKey } from '../i18n';

interface HeaderProps {
  onOpenBooking: () => void;
  selectedProductCount: number;
}

const navItems: { href: string; key: UIKey }[] = [
  { href: '#services', key: 'nav.services' },
  { href: '#masters', key: 'nav.masters' },
  { href: '#about', key: 'nav.about' },
  { href: '#location', key: 'nav.location' },
];

export function Header({ onOpenBooking, selectedProductCount }: HeaderProps) {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  const textCls = solid ? 'text-[#171A20]' : 'text-white';
  const hoverCls = solid ? 'hover:bg-[#171A20]/5' : 'hover:bg-white/15';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          solid ? 'bg-white/90 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 min-[360px]:px-5 sm:px-10 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-6">
          <a href="#" aria-label="MEN SPACE" className="shrink-0">
            <Logo tone={solid ? 'dark' : 'light'} />
          </a>

          <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`px-4 py-1.5 rounded-[4px] text-[14px] font-medium transition-colors ${textCls} ${hoverCls}`}
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1 shrink-0">
            <LangSwitcher tone={solid ? 'dark' : 'light'} className="mr-1 sm:mr-2" />
            <button
              type="button"
              onClick={onOpenBooking}
              className={`hidden sm:inline-flex px-4 py-1.5 rounded-[4px] text-[14px] font-medium transition-colors cursor-pointer ${textCls} ${hoverCls}`}
            >
              {selectedProductCount > 0 ? `${t('nav.book')} (${selectedProductCount})` : t('nav.book')}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              className={`lg:hidden px-3 min-[360px]:px-4 py-1.5 rounded-[4px] text-[14px] font-medium transition-colors cursor-pointer ${
                solid ? 'bg-[#171A20]/5 text-[#171A20]' : 'bg-white/15 text-white backdrop-blur-sm'
              }`}
            >
              {t('nav.menu')}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={() => setMenuOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-full max-w-[320px] bg-white px-6 pt-5 pb-8 overflow-y-auto">
            <div className="flex items-center justify-between">
              <LangSwitcher />
              <button
                type="button"
                aria-label={t('nav.closeMenu')}
                onClick={() => setMenuOpen(false)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-[4px] text-[#171A20] hover:bg-[#171A20]/5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav aria-label="Mobile" className="mt-4 flex flex-col">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-[4px] text-[16px] font-medium text-[#171A20] hover:bg-[#171A20]/5"
                >
                  {t(item.key)}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenBooking();
                }}
                className="mt-6 min-h-[44px] rounded-[4px] bg-[#171A20] text-white text-[14px] font-medium cursor-pointer"
              >
                {selectedProductCount > 0 ? `${t('cta.bookOnline')} (${selectedProductCount})` : t('cta.bookOnline')}
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
