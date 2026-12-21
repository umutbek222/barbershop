import { ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { SERVICES, SETTINGS, formatKgs } from '../data/barbershop';

const prices = SERVICES.map((s) => s.priceKgs).filter((n) => n > 0);
const minPrice = prices.length ? Math.min(...prices) : 0;
const maxPrice = prices.length ? Math.max(...prices) : 0;

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section className="border-b border-[#F5F5F5]/10 bg-[#0B0B0C]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* 2-Column Asymmetric Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Proposition & Primary Action */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-[13px] text-[#9A9A9A] tracking-wide">
                <span>{SETTINGS.addressShort}</span>
                <span aria-hidden="true">·</span>
                <span>Бишкек</span>
              </div>

              <h1
                className="font-display font-light text-[#F5F5F5] leading-[1.06] tracking-[-0.015em] text-balance"
                style={{ fontSize: 'clamp(2.35rem, 4.1vw, 3.85rem)' }}
              >
                Архитектуралык чач кыркыруу жана классикалык кыруу өнөрү
              </h1>

              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#9A9A9A] max-w-[46ch]">
                Шаардын ызы-чуусунан алыс, тынчтык менен тактыкка негизделген эркектердин груминг үйү. Жеке пропорцияга ылайык кыркыруу, тоо арчасы кошулган ысык сүлгү ритуалы жана кылдат тейлөө.
              </p>
            </div>

            <div className="pt-8 lg:pt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenBooking}
                className="min-h-[46px] px-7 py-3 bg-[#D4D4D4] hover:bg-[#FFFFFF] text-[#0B0B0C] text-[14px] font-semibold tracking-wide rounded-sm transition-colors duration-150 inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F5F5]"
              >
                <span>Убакыт белгилөө</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#services"
                className="min-h-[44px] inline-flex items-center text-[14px] font-medium text-[#F5F5F5] hover:text-[#D4D4D4] transition-colors duration-150 whitespace-nowrap shrink-0 border-b border-[#F5F5F5]/25 hover:border-[#D4D4D4] pb-0.5"
              >
                Кызматтар тизмеси
              </a>
            </div>
          </div>

          {/* Right Column: Dominant 16:9 Architectural Hero Photograph */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-sm border border-[#F5F5F5]/10 min-h-[280px] sm:min-h-[380px] lg:min-h-[480px]">
            <ResilientImage
              src="src/assets/images/hero_barbershop_bishkek_1796547595081.jpg"
              alt="Бишкектеги MEN SPACE барбершобунун интерьери"
              fallbackTitle="MEN SPACE"
              className="w-full h-full lg:h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/65 via-transparent to-[#0B0B0C]/20"
            />
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[12px] text-[#F5F5F5]/85">
              <span>MEN SPACE · Бишкек</span>
              <span>{SETTINGS.addressShort}</span>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Strip Below Hero Split */}
        <div className="mt-10 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#F5F5F5]/10 divide-y sm:divide-y-0 sm:divide-x divide-[#F5F5F5]/10">
          <div className="py-5 pr-4 lg:px-6 lg:first:pl-0">
            <div className="font-mono tabular-nums text-[20px] sm:text-[22px] font-medium text-[#F5F5F5]">
              {SETTINGS.workHours}
            </div>
            <div className="mt-1 text-[13px] text-[#9A9A9A]">{SETTINGS.workDays}</div>
          </div>
          <div className="py-5 pl-4 lg:px-6">
            <div className="font-mono tabular-nums text-[20px] sm:text-[22px] font-medium text-[#F5F5F5]">
              {SERVICES.length} кызмат
            </div>
            <div className="mt-1 text-[13px] text-[#9A9A9A]">Чач, сакал жана бетке кам көрүү</div>
          </div>
          <div className="py-5 pr-4 lg:px-6">
            <div className="font-mono tabular-nums text-[20px] sm:text-[22px] font-medium text-[#F5F5F5]">
              {formatKgs(minPrice).replace(" сом", "")} – {formatKgs(maxPrice)}
            </div>
            <div className="mt-1 text-[13px] text-[#9A9A9A]">Кызмат баалары</div>
          </div>
          <div className="py-5 pl-4 lg:px-6 lg:last:pr-0">
            <div className="font-mono tabular-nums text-[20px] sm:text-[22px] font-medium text-[#F5F5F5]">
              {SETTINGS.addressShort}
            </div>
            <div className="mt-1 text-[13px] text-[#9A9A9A]">Бишкек</div>
          </div>
        </div>
      </div>
    </section>
  );
}
