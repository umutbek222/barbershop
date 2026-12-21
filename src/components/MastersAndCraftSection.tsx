import { BARBERS, BarberProfile, TESTIMONIALS } from '../data/barbershop';
import { ResilientImage } from './ResilientImage';
import { Btn, SectionTitle } from './ui';

interface MastersAndCraftSectionProps {
  onSelectBarber: (barber: BarberProfile) => void;
  onOpenBooking: () => void;
}

const FEATURES = [
  { title: 'Жеке мамиле', text: 'Устат каалооңузду угуп, чачыңызга жана бетиңизге ылайык форманы сунуштайт.' },
  { title: 'Таза шаймандар', text: 'Ар бир кардардан кийин шаймандар тазаланат жана дезинфекцияланат.' },
  { title: 'Кезексиз', text: 'Алдын ала онлайн жазылуу — келгенде күтпөйсүз.' },
];

export function MastersAndCraftSection({ onSelectBarber, onOpenBooking }: MastersAndCraftSectionProps) {
  return (
    <>
      <section id="masters" className="bg-[#F4F4F4] py-20 sm:py-28 scroll-mt-14">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <SectionTitle title="Усталар" subtitle="Устаңызды тандап, ага түз жазылыңыз." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BARBERS.map((b) => (
              <article key={b.id} className="bg-white rounded-[8px] overflow-hidden flex flex-col">
                <div className="aspect-[4/5] overflow-hidden bg-[#E9E9E9]">
                  <ResilientImage
                    src={b.image}
                    alt={`${b.name} — ${b.role}`}
                    fallbackTitle={b.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 gap-4">
                  <div className="flex-1">
                    <h3 className="text-[22px] font-medium text-[#171A20]">{b.name}</h3>
                    <p className="mt-1 text-[14px] text-[#5C5E62]">
                      {b.role}
                      {b.experienceYears ? ` · ${b.experienceYears} жыл тажрыйба` : ''}
                    </p>
                    {b.specialty && <p className="mt-3 text-[14px] text-[#393C41]">{b.specialty}</p>}
                    {b.availableDays && <p className="mt-1 text-[13px] text-[#5C5E62]">{b.availableDays}</p>}
                  </div>
                  <Btn variant="solid" className="w-full" onClick={() => onSelectBarber(b)}>
                    Устага жазылуу
                  </Btn>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="bg-white py-20 sm:py-28 scroll-mt-14">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
          <SectionTitle
            title="Биз жөнүндө"
            subtitle="MEN SPACE — Бишкектеги эркектер барбершобу. Таза контур, так сызыктар жана үйдө оңой жасалгалануучу чач."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {FEATURES.map((f) => (
              <div key={f.title}>
                <h3 className="text-[20px] font-medium text-[#171A20]">{f.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#5C5E62]">{f.text}</p>
              </div>
            ))}
          </div>

          {TESTIMONIALS.length > 0 && (
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
              {TESTIMONIALS.map((t) => (
                <blockquote key={t.id} className="bg-[#F4F4F4] rounded-[8px] p-6">
                  <p className="text-[15px] leading-[1.6] text-[#171A20]">«{t.quote}»</p>
                  <footer className="mt-4 text-[13px] text-[#5C5E62]">
                    <span className="font-medium text-[#171A20]">{t.author}</span>
                    {[t.role, t.company].filter(Boolean).length > 0 &&
                      ` · ${[t.role, t.company].filter(Boolean).join(' · ')}`}
                  </footer>
                </blockquote>
              ))}
            </div>
          )}

          <div className="mt-14 flex justify-center">
            <Btn variant="solid" wide onClick={onOpenBooking}>
              Онлайн жазылуу
            </Btn>
          </div>
        </div>
      </section>
    </>
  );
}
