import { ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { SETTINGS } from '../data/barbershop';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section className="border-b border-[#F4F1EA]/10 bg-[#0B0B0C]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* 2-Column Asymmetric Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Proposition & Primary Action */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-[13px] text-[#A6A29A] tracking-wide">
                <span>{SETTINGS.addressShort}</span>
                <span aria-hidden="true">·</span>
                <span>Бишкек</span>
              </div>

              <h1
                className="font-display font-semibold text-[#F4F1EA] leading-[1.06] tracking-[-0.015em] text-balance"
                style={{ fontSize: 'clamp(2.35rem, 4.1vw, 3.85rem)' }}
              >
                Архитектуралык чач кыркыруу жана классикалык кыруу өнөрү
              </h1>

              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#A6A29A] max-w-[46ch]">
                Шаардын ызы-чуусунан алыс, тынчтык менен тактыкка негизделген эркектердин груминг үйү. Жеке пропорцияга ылайык кыркыруу, тоо арчасы кошулган ысык сүлгү ритуалы жана кылдат тейлөө.
              </p>
            </div>

            <div className="pt-8 lg:pt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenBooking}
                className="min-h-[46px] px-7 py-3 bg-[#C6A46C] hover:bg-[#D5B57E] text-[#0B0B0C] text-[14px] font-semibold tracking-wide rounded-sm transition-colors duration-150 inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F1EA]"
              >
                <span>Убакыт белгилөө</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#services"
                className="min-h-[44px] inline-flex items-center text-[14px] font-medium text-[#F4F1EA] hover:text-[#C6A46C] transition-colors duration-150 whitespace-nowrap shrink-0 border-b border-[#F4F1EA]/25 hover:border-[#C6A46C] pb-0.5"
              >
                Кызматтар тизмеси
              </a>
            </div>
          </div>

          {/* Right Column: Dominant 16:9 Architectural Hero Photograph */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-sm border border-[#F4F1EA]/10 min-h-[280px] sm:min-h-[380px] lg:min-h-[480px]">
            <ResilientImage
              src="src/assets/images/hero_barbershop_bishkek_1796547595081.jpg"
              alt="Бишкектеги УСТА премиум барбершобунун жаңгак жыгачынан жасалган интерьери"
              fallbackTitle="УСТА · Эркиндик 42"
              className="w-full h-full lg:h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/65 via-transparent to-[#0B0B0C]/20"
            />
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[12px] text-[#F4F1EA]/85">
              <span>Бөлмө № 1 · Негизги зал</span>
              <span className="font-mono tabular-nums">42.8746° N, 74.6078° E</span>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Strip Below Hero Split */}
        <div className="mt-10 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#F4F1EA]/10 divide-y sm:divide-y-0 sm:divide-x divide-[#F4F1EA]/10">
          <div className="py-5 pr-4 lg:px-6 lg:first:pl-0">
            <div className="font-mono tabular-nums text-[20px] sm:text-[22px] font-medium text-[#F4F1EA]">
              {SETTINGS.workHours}
            </div>
            <div className="mt-1 text-[13px] text-[#A6A29A]">{SETTINGS.workDays}</div>
          </div>
          <div className="py-5 pl-4 lg:px-6">
            <div className="font-mono tabular-nums text-[20px] sm:text-[22px] font-medium text-[#F4F1EA]">
              45 – 90 мүн
            </div>
            <div className="mt-1 text-[13px] text-[#A6A29A]">Ар бир сеанс узактыгы</div>
          </div>
          <div className="py-5 pr-4 lg:px-6">
            <div className="font-mono tabular-nums text-[20px] sm:text-[22px] font-medium text-[#F4F1EA]">
              4.9 / 5.0
            </div>
            <div className="mt-1 text-[13px] text-[#A6A29A]">1 400+ туруктуу коноктор</div>
          </div>
          <div className="py-5 pl-4 lg:px-6 lg:last:pr-0">
            <div className="font-mono tabular-nums text-[20px] sm:text-[22px] font-medium text-[#F4F1EA]">
              Эркиндик 42
            </div>
            <div className="mt-1 text-[13px] text-[#A6A29A]">Тарыхый борбор, Бишкек</div>
          </div>
        </div>
      </div>
    </section>
  );
}
