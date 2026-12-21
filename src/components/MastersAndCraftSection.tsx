import { BarberProfile, TESTIMONIALS } from '../data/barbershop';
import { Btn, SectionTitle } from './ui';
import { MastersCarousel } from './MastersCarousel';
import { useI18n, type UIKey } from '../i18n';

interface MastersAndCraftSectionProps {
  onSelectBarber: (barber: BarberProfile) => void;
  onOpenBooking: () => void;
}

const FEATURES = ['f1', 'f2', 'f3'] as const;

export function MastersAndCraftSection({ onSelectBarber, onOpenBooking }: MastersAndCraftSectionProps) {
  const { t, p } = useI18n();
  return (
    <>
      <section id="masters" className="bg-[#F4F4F4] py-20 sm:py-28 scroll-mt-14">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <SectionTitle title={t('masters.title')} subtitle={t('masters.subtitle')} />
          <MastersCarousel onSelectBarber={onSelectBarber} />
        </div>
      </section>

      <section id="about" className="bg-white py-20 sm:py-28 scroll-mt-14">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
          <SectionTitle
            title={t('about.title')}
            subtitle={t('about.subtitle')}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {FEATURES.map((f) => (
              <div key={f}>
                <h3 className="text-[20px] font-medium text-[#171A20]">{t(`about.${f}.title` as UIKey)}</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#5C5E62]">{t(`about.${f}.text` as UIKey)}</p>
              </div>
            ))}
          </div>

          {TESTIMONIALS.length > 0 && (
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
              {TESTIMONIALS.map((r) => (
                <blockquote key={r.id} className="bg-[#F4F4F4] rounded-[8px] p-6">
                  <p className="text-[15px] leading-[1.6] text-[#171A20]">«{p(r, 'quote')}»</p>
                  <footer className="mt-4 text-[13px] text-[#5C5E62]">
                    <span className="font-medium text-[#171A20]">{r.author}</span>
                    {[r.role, r.company].filter(Boolean).length > 0 &&
                      ` · ${[p(r, 'role'), r.company].filter(Boolean).join(' · ')}`}
                  </footer>
                </blockquote>
              ))}
            </div>
          )}

          <div className="mt-14 flex justify-center">
            <Btn variant="solid" wide onClick={onOpenBooking}>
              {t('cta.bookOnline')}
            </Btn>
          </div>
        </div>
      </section>
    </>
  );
}
