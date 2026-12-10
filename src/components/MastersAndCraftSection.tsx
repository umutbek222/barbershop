import { BARBERS, BarberProfile, TESTIMONIALS } from '../data/barbershop';
import { ResilientImage } from './ResilientImage';
import { Reveal, TiltCard } from './motion';

interface MastersAndCraftSectionProps {
  onSelectBarber: (barber: BarberProfile) => void;
  onOpenBooking: () => void;
}

export function MastersAndCraftSection({
  onSelectBarber,
  onOpenBooking,
}: MastersAndCraftSectionProps) {
  return (
    <>
      {/* Masters Section */}
      <section id="masters" className="py-16 lg:py-24 bg-[#0B0B0C] border-b border-[#F4F1EA]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-12">
            <div className="max-w-xl">
              <p className="text-[13px] text-[#C6A46C] tracking-wide mb-2">
                Чеберлер курамы
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F1EA] leading-[1.15] text-balance">
                Кесибин өнөр деңгээлине жеткирген усталар
              </h2>
            </div>
            <p className="text-[14px] text-[#A6A29A] max-w-sm">
              Ар бир уста жеке консультациядан баштап, форма узакка бузулбай сакталышына чейин жооп берет.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BARBERS.map((barber, i) => (
              <Reveal key={barber.id} delay={i * 0.12}>
              <TiltCard className="rounded-sm">
              <article
                className="group/card flex flex-col h-full bg-[#111113] border border-[#F4F1EA]/10 rounded-sm overflow-hidden"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#141416] relative">
                  <ResilientImage
                    src={barber.image}
                    alt={`${barber.name} — ${barber.role}`}
                    fallbackTitle={barber.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/card:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111113] to-transparent"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <div className="flex items-center gap-2 text-[12px] text-[#A6A29A]">
                      <span>{barber.role}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {barber.experienceYears} жыл тажрыйба
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F1EA]">
                      {barber.name}
                    </h3>

                    <p className="mt-2 text-[13px] font-medium text-[#C6A46C]">
                      {barber.specialty}
                    </p>

                    <p className="mt-3 text-[14px] leading-[1.6] text-[#A6A29A]">
                      {barber.bio}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#F4F1EA]/10 flex items-center justify-between gap-4">
                    <span className="text-[12px] text-[#A6A29A]">{barber.availableDays}</span>
                    <button
                      type="button"
                      onClick={() => onSelectBarber(barber)}
                      className="min-h-[40px] px-4 py-2 bg-[#F4F1EA]/5 hover:bg-[#C6A46C] text-[#F4F1EA] hover:text-[#0B0B0C] border border-[#F4F1EA]/15 hover:border-[#C6A46C] text-[13px] font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46C]"
                    >
                      Устага жазылуу
                    </button>
                  </div>
                </div>
              </article>
              </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship Ritual & Adjacent Client Proof */}
      <section id="ritual" className="py-16 lg:py-24 bg-[#111113] border-b border-[#F4F1EA]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left: 4:3 Ritual Photograph */}
            <Reveal className="lg:col-span-6">
            <TiltCard max={5} className="rounded-sm">
            <div className="h-full overflow-hidden rounded-sm border border-[#F4F1EA]/10 bg-[#0B0B0C]">
              <ResilientImage
                src="src/assets/images/ritual_hot_towel_shave_1796547595689.jpg"
                alt="Ысык сүлгү жана устара менен салттуу кыруу ритуалы"
                fallbackTitle="Салттуу кыруу ритуалы"
                className="w-full h-full min-h-[320px] object-cover"
              />
            </div>
            </TiltCard>
            </Reveal>

            {/* Right: Ritual Details & Adjacent Proof */}
            <Reveal delay={0.15} className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div>
                <p className="text-[13px] text-[#C6A46C] tracking-wide mb-2">
                  Атмосфера жана стандарт
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F1EA] leading-[1.15] text-balance">
                  Шашпаган тейлөө, арча жыты жана стерилдүү тактык
                </h2>
                <p className="mt-4 text-[15px] leading-[1.65] text-[#A6A29A]">
                  Биздин отургучта шашылыш сөздөр болбойт. Ар бир сеанс жылуу эвкалипт жана кыргыз арчасынын буусуна басылган сүлгү, жаңы ачылуучу жапон Feather устарасы жана кааласаңыз — эспрессо же тоо чөп чайы менен коштолот.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#F4F1EA]/10">
                  <div>
                    <div className="text-[14px] font-semibold text-[#F4F1EA]">
                      3 баскычтуу стерилизация
                    </div>
                    <p className="mt-1 text-[13px] text-[#A6A29A]">
                      Бардык металл шаймандар ар бир коноктон кийин автоклавдан өтөт.
                    </p>
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-[#F4F1EA]">
                      Тынч зал & Жеке жазуу
                    </div>
                    <p className="mt-1 text-[13px] text-[#A6A29A]">
                      Болгону 4 отургуч, акустикалык комфорт жана кезексиз кабыл алуу.
                    </p>
                  </div>
                </div>
              </div>

              {/* Attributed Testimonials Adjacent to Standard Claims */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#F4F1EA]/10">
                {TESTIMONIALS.map((item) => (
                  <blockquote key={item.id} className="space-y-3">
                    <p className="text-[13px] leading-[1.6] text-[#F4F1EA]/90">
                      «{item.quote}»
                    </p>
                    <footer className="text-[12px] text-[#A6A29A]">
                      <div className="font-semibold text-[#F4F1EA]">{item.author}</div>
                      <div>
                        {item.role} · {item.company}
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="min-h-[42px] px-6 py-2.5 border border-[#C6A46C] text-[#C6A46C] hover:bg-[#C6A46C] hover:text-[#0B0B0C] text-[13px] font-semibold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46C]"
                >
                  Сеанска орун брондоо
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
