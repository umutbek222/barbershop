import { useState } from 'react';
import {
  SERVICES,
  SERVICE_CATEGORIES,
  ServiceCategory,
  ServiceItem,
  formatKgs,
} from '../data/barbershop';
import { motion, AnimatePresence } from 'motion/react';
import { Reveal } from './motion';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="py-16 lg:py-24 bg-[#111113] border-b border-[#F4F1EA]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header & Segmented Filter Controls */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#F4F1EA]/10">
          <div className="max-w-xl">
            <p className="text-[13px] text-[#C6A46C] tracking-wide mb-2">
              Кызматтар жана баалар
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F1EA] leading-[1.15] text-balance">
              Ар бир деталь чеберчилик менен өлчөнгөн
            </h2>
          </div>

          {/* Functional Segmented Filter Bar */}
          <div
            role="tablist"
            aria-label="Кызмат түрлөрү"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#0B0B0C] border border-[#F4F1EA]/10 rounded-sm self-start lg:self-auto"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-[13px] font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46C] ${
                    isActive
                      ? 'bg-[#C6A46C] text-[#0B0B0C] font-semibold'
                      : 'text-[#A6A29A] hover:text-[#F4F1EA]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Editorial Numbered Service List */}
        <div className="divide-y divide-[#F4F1EA]/10">
          <AnimatePresence mode="popLayout" initial={false}>
          {filteredServices.map((service, i) => (
            <motion.div
              key={service.id}
              layout
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24, transition: { duration: 0.2 } }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group relative py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center before:absolute before:left-0 before:top-0 before:h-px before:w-0 before:bg-[#C6A46C] hover:before:w-full before:transition-all before:duration-500"
            >
              {/* Index & Title */}
              <div className="md:col-span-5 flex items-baseline gap-4">
                <span className="font-mono tabular-nums text-[13px] text-[#C6A46C] shrink-0 transition-transform duration-300 group-hover:-translate-x-1">
                  {service.index}.
                </span>
                <div>
                  <h3 className="font-display text-[22px] sm:text-[24px] font-medium text-[#F4F1EA] group-hover:text-[#C6A46C] transition-colors duration-150">
                    {service.title}
                  </h3>
                  <div className="mt-1 flex items-center gap-2 text-[12px] text-[#A6A29A]">
                    <span>{service.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{service.durationMin} мүн</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="md:col-span-4 text-[14px] leading-[1.6] text-[#A6A29A]">
                {service.description}
              </p>

              {/* Price & Action */}
              <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-5">
                <span className="font-mono tabular-nums text-[16px] font-medium text-[#F4F1EA] whitespace-nowrap">
                  {formatKgs(service.priceKgs)}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="min-h-[40px] px-4 py-2 border border-[#F4F1EA]/20 hover:border-[#C6A46C] hover:bg-[#C6A46C] hover:text-[#0B0B0C] text-[#F4F1EA] text-[13px] font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46C]"
                >
                  Тандоо
                </button>
              </div>
            </motion.div>
          ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
