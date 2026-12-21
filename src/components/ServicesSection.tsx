import { useState } from 'react';
import { SERVICES, SERVICE_CATEGORIES, ServiceCategory, ServiceItem, formatKgs } from '../data/barbershop';
import { Btn, Panel, SectionTitle } from './ui';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

function formatDuration(min: number) {
  if (min >= 60 && min % 60 === 0) return `${min / 60} саат`;
  if (min > 60) return `${Math.floor(min / 60)} саат ${min % 60} мүн`;
  return `${min} мүн`;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const categories = SERVICE_CATEGORIES.filter(
    (c) => c.id === 'all' || SERVICES.some((s) => s.category === c.id),
  );
  const filtered =
    activeCategory === 'all' ? SERVICES : SERVICES.filter((s) => s.category === activeCategory);

  // Самая полная услуга — для второго экрана
  const featured =
    SERVICES.filter((s) => s.category === 'ritual').sort((a, b) => b.priceKgs - a.priceKgs)[0] ??
    [...SERVICES].sort((a, b) => b.priceKgs - a.priceKgs)[0];

  return (
    <>
      {featured && (
        <Panel
          image="src/assets/images/ritual_hot_towel_shave_1796547595689.jpg"
          alt={featured.title}
          title={featured.title}
          subtitle={`${formatKgs(featured.priceKgs)} · ${formatDuration(featured.durationMin)}`}
        >
          <Btn variant="dark" wide onClick={() => onSelectService(featured)}>
            Жазылуу
          </Btn>
          <Btn variant="light" wide href="#services">
            Бардык кызматтар
          </Btn>
        </Panel>
      )}

      <section id="services" className="bg-white py-20 sm:py-28 scroll-mt-14">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <SectionTitle title="Кызматтар жана баалар" subtitle="Кызматты тандап, ыңгайлуу убакытка онлайн жазылыңыз." />

          <div className="flex justify-center mb-10 -mx-5 px-5 overflow-x-auto [scrollbar-width:none]">
            <div
              role="tablist"
              aria-label="Кызмат түрлөрү"
              className="inline-flex flex-nowrap gap-1 p-1 rounded-[6px] bg-[#F4F4F4] shrink-0"
            >
              {categories.map((c) => {
                const active = activeCategory === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(c.id)}
                    className={`px-4 py-2 rounded-[4px] text-[14px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                      active ? 'bg-white text-[#171A20] shadow-[0_1px_4px_rgba(0,0,0,0.1)]' : 'text-[#5C5E62] hover:text-[#171A20]'
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="border-t border-[#171A20]/10">
            {filtered.map((s) => (
              <li
                key={s.id}
                className="py-6 border-b border-[#171A20]/10 grid grid-cols-[1fr_auto] gap-x-6 gap-y-3 items-center"
              >
                <div className="min-w-0">
                  <h3 className="text-[18px] sm:text-[20px] font-medium text-[#171A20]">{s.title}</h3>
                  <p className="mt-1 text-[14px] leading-[1.55] text-[#5C5E62]">
                    {formatDuration(s.durationMin)}
                    {s.description ? ` · ${s.description}` : ''}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3 sm:gap-6">
                  <span className="text-[18px] font-medium text-[#171A20] whitespace-nowrap tabular-nums">
                    {formatKgs(s.priceKgs)}
                  </span>
                  <Btn variant="outline" className="min-h-[36px] px-5 text-[13px]" onClick={() => onSelectService(s)}>
                    Тандоо
                  </Btn>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
