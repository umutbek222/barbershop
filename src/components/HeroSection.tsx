import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { HeroCanvas } from './HeroCanvas';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

const STATS = [
  { value: '09:00 – 22:00', label: 'Дүйшөмбү — Жекшемби' },
  { value: '45 – 90 мүн', label: 'Ар бир сеанс узактыгы' },
  { value: '4.9 / 5.0', label: '1 400+ туруктуу коноктор' },
  { value: 'Эркиндик 42', label: 'Тарыхый борбор, Бишкек' },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.08, 1.18]);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative isolate overflow-hidden border-b border-[#F4F1EA]/10 bg-[#0B0B0C]"
      >
        {/* Warm vignette behind the 3D scene */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_72%_45%,rgba(198,164,108,0.16),transparent_70%),radial-gradient(40%_50%_at_10%_90%,rgba(122,38,38,0.14),transparent_70%)]"
        />
        <HeroCanvas sectionRef={sectionRef} />
        {/* Keeps text readable where it overlaps the scene */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/40 to-transparent lg:bg-gradient-to-r lg:from-[#0B0B0C]/90 lg:via-[#0B0B0C]/30 lg:to-transparent"
        />

        <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] flex flex-col justify-end lg:justify-center pt-[52svh] lg:pt-16 pb-8 lg:pb-10">
          <div className="max-w-[620px] space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="flex items-center gap-3 text-[12px] sm:text-[13px] text-[#A6A29A] tracking-[0.18em] uppercase"
            >
              <span className="h-px w-8 bg-[#C6A46C]" aria-hidden="true" />
              <span>Эркиндик бульвары 42 · Бишкек</span>
            </motion.div>

            <h1
              className="font-display font-semibold text-[#F4F1EA] leading-[1.02] tracking-[-0.02em] text-balance"
              style={{ fontSize: 'clamp(2.6rem, 6vw, 5.4rem)' }}
            >
              {['Архитектуралык', 'чач кыркыруу', 'жана классикалык', 'кыруу өнөрү'].map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className={`block ${i === 3 ? 'italic text-[#C6A46C]' : ''}`}
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.15 + i * 0.1, ease }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease }}
              className="text-[15px] sm:text-[17px] leading-[1.65] text-[#A6A29A] max-w-[48ch]"
            >
              Шаардын ызы-чуусунан алыс, тынчтык менен тактыкка негизделген эркектердин груминг үйү. Жеке пропорцияга ылайык кыркыруу, тоо арчасы кошулган ысык сүлгү ритуалы жана кылдат тейлөө.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75, ease }}
              className="pt-2 flex flex-wrap items-center gap-6"
            >
              <button
                type="button"
                onClick={onOpenBooking}
                className="group min-h-[50px] px-8 py-3 bg-[#C6A46C] hover:bg-[#D5B57E] text-[#0B0B0C] text-[14px] font-semibold tracking-wide rounded-sm transition-all duration-200 inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_10px_40px_-10px_rgba(198,164,108,0.6)] hover:shadow-[0_14px_50px_-8px_rgba(198,164,108,0.75)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F1EA]"
              >
                <span>Убакыт белгилөө</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </button>

              <a
                href="#services"
                className="min-h-[44px] inline-flex items-center text-[14px] font-medium text-[#F4F1EA] hover:text-[#C6A46C] transition-colors duration-150 whitespace-nowrap shrink-0 border-b border-[#F4F1EA]/25 hover:border-[#C6A46C] pb-0.5"
              >
                Кызматтар тизмеси
              </a>
            </motion.div>
          </div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-12 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 border-t border-[#F4F1EA]/10 bg-[#0B0B0C]/40 backdrop-blur-sm"
          >
            {STATS.map((s, i) => (
              <div
                key={s.value}
                className={`py-5 ${i % 2 ? 'pl-4' : 'pr-4'} lg:px-6 lg:first:pl-0 ${i ? 'lg:border-l' : ''} border-[#F4F1EA]/10`}
              >
                <div className="font-mono tabular-nums text-[18px] sm:text-[22px] font-medium text-[#F4F1EA]">
                  {s.value}
                </div>
                <div className="mt-1 text-[12px] sm:text-[13px] text-[#A6A29A]">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Parallax interior band */}
      <div
        ref={bandRef}
        className="relative h-[46svh] min-h-[300px] max-h-[560px] overflow-hidden border-b border-[#F4F1EA]/10 bg-[#141416]"
      >
        <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0">
          <ResilientImage
            src="src/assets/images/hero_barbershop_bishkek_1796547595081.jpg"
            alt="Бишкектеги УСТА премиум барбершобунун жаңгак жыгачынан жасалган интерьери"
            fallbackTitle="УСТА · Эркиндик 42"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0B0C] via-transparent to-[#0B0B0C]/80"
        />
        <div className="absolute bottom-5 inset-x-0 max-w-[1280px] mx-auto px-5 sm:px-8 flex items-center justify-between text-[12px] text-[#F4F1EA]/85">
          <span>Бөлмө № 1 · Негизги зал</span>
          <span className="font-mono tabular-nums">42.8746° N, 74.6078° E</span>
        </div>
      </div>
    </>
  );
}
