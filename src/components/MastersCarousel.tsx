import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BARBERS, BarberProfile } from '../data/barbershop';
import { useI18n } from '../i18n';
import { BarberAvatar } from './Initials';
import { Btn } from './ui';

/** 3D-карусель мастеров: активный мастер в центре, соседние — повёрнуты и в глубине. */
export function MastersCarousel({ onSelectBarber }: { onSelectBarber: (b: BarberProfile) => void }) {
  const { t, p } = useI18n();
  const n = BARBERS.length;
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);

  const go = useCallback((dir: number) => setActive((a) => (a + dir + n) % n), [n]);

  useEffect(() => {
    if (active >= n) setActive(0);
  }, [active, n]);

  if (n === 0) return null;
  const current = BARBERS[active] ?? BARBERS[0];

  // Кратчайшее смещение по кругу: -1, 0, 1, ...
  const offsetOf = (i: number) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  return (
    <div
      className="select-none"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
    >
      <div
        className="relative h-[360px] sm:h-[460px] lg:h-[520px] [perspective:1400px] touch-pan-y [overflow-x:clip] -mx-5 sm:mx-0"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {BARBERS.map((b, i) => {
          const d = offsetOf(i);
          const abs = Math.abs(d);
          const hidden = abs > 2;
          const transform =
            d === 0
              ? 'translateX(-50%) translateZ(0) rotateY(0deg) scale(1)'
              : `translateX(calc(-50% + ${d * 62}%)) translateZ(${-180 * abs}px) rotateY(${d > 0 ? -38 : 38}deg) scale(${1 - 0.12 * abs})`;
          return (
            <button
              key={b.id}
              type="button"
              aria-label={p(b, 'name')}
              aria-current={d === 0}
              tabIndex={d === 0 ? 0 : -1}
              onClick={() => (d === 0 ? onSelectBarber(b) : go(d))}
              className="absolute left-1/2 top-0 h-full aspect-[3/4] rounded-[10px] overflow-hidden bg-[#E9E9E9] cursor-pointer transition-all duration-500 ease-[cubic-bezier(.2,.7,.2,1)] [transform-style:preserve-3d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3E6AE1]"
              style={{
                transform,
                zIndex: 10 - abs,
                opacity: hidden ? 0 : d === 0 ? 1 : abs === 1 ? 0.55 : 0.25,
                filter: d === 0 ? 'none' : 'saturate(0.6)',
                boxShadow: d === 0 ? '0 30px 60px -20px rgba(23,26,32,0.45)' : 'none',
                pointerEvents: hidden ? 'none' : 'auto',
              }}
            >
              <BarberAvatar
                name={p(b, 'name')}
                image={b.image}
                dark
                textClass="text-[96px] sm:text-[120px] font-extralight tracking-wide"
                className="w-full h-full pointer-events-none"
              />
            </button>
          );
        })}
      </div>

      <div className="mt-8 text-center min-h-[72px]" aria-live="polite">
        <h3 className="text-[28px] sm:text-[32px] font-medium text-[#171A20]">{p(current, 'name')}</h3>
        <p className="mt-1 text-[15px] text-[#5C5E62]">
          {p(current, 'role')}
          {current.experienceYears ? ` · ${current.experienceYears} ${t('masters.years')}` : ''}
        </p>
        {current.specialty && <p className="mt-2 text-[15px] text-[#393C41]">{p(current, 'specialty')}</p>}
        {current.availableDays && <p className="mt-1 text-[13px] text-[#5C5E62]">{p(current, 'availableDays')}</p>}
      </div>

      {n > 1 && (
        <div className="mt-5 flex justify-center gap-2" role="tablist" aria-label={t('masters.title')}>
          {BARBERS.map((b, i) => (
            <button
              key={b.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={p(b, 'name')}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                i === active ? 'w-6 bg-[#171A20]' : 'w-1.5 bg-[#171A20]/25 hover:bg-[#171A20]/50'
              }`}
            />
          ))}
        </div>
      )}

      <div className="mt-6 flex flex-col items-center gap-5">
        <Btn variant="solid" wide onClick={() => onSelectBarber(current)}>
          {t('masters.book')}
        </Btn>
        {n > 1 && (
          <div className="flex gap-3">
            <button
              type="button"
              aria-label="←"
              onClick={() => go(-1)}
              className="w-11 h-11 rounded-full bg-[#171A20] text-white inline-flex items-center justify-center hover:bg-[#393C41] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="→"
              onClick={() => go(1)}
              className="w-11 h-11 rounded-full bg-[#171A20] text-white inline-flex items-center justify-center hover:bg-[#393C41] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
