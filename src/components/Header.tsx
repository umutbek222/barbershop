import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: () => void;
  selectedProductCount: number;
}

export function Header({ onOpenBooking, selectedProductCount }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#services', label: 'Кызматтар' },
    { href: '#masters', label: 'Усталар' },
    { href: '#ritual', label: 'Ритуал' },
    { href: '#location', label: 'Дарек' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0C]/90 backdrop-blur-md border-b border-[#F4F1EA]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="font-display text-2xl sm:text-[28px] font-semibold tracking-[0.14em] text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A46C]"
        >
          УСТА
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Негизги навигация"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#A6A29A]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#F4F1EA] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-[#C6A46C] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A46C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="min-h-[42px] px-5 py-2.5 bg-[#C6A46C] hover:bg-[#D5B57E] text-[#0B0B0C] text-[13px] font-semibold tracking-wide rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F1EA]"
          >
            {selectedProductCount > 0
              ? `Жазылуу (${selectedProductCount})`
              : 'Жазылуу'}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Менюну жабуу' : 'Менюну ачуу'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-[#F4F1EA] hover:text-[#C6A46C] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#F4F1EA]/10 bg-[#0B0B0C] px-5 py-4">
          <nav aria-label="Мобилдик навигация" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center text-[15px] font-medium text-[#F4F1EA] hover:text-[#C6A46C] border-b border-[#F4F1EA]/5 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
