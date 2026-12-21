import { BARBERS, BarberProfile, TESTIMONIALS } from '../data/barbershop';
import { ResilientImage } from './ResilientImage';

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
      <section id="masters" className="py-16 lg:py-24 bg-[#0B0B0C] border-b border-[#F5F5F5]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-12">
            <div className="max-w-xl">
              <p className="text-[13px] text-[#D4D4D4] tracking-wide mb-2">
                Чеберлер курамы
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-light text-[#F5F5F5] leading-[1.15] text-balance">
                Кесибин өнөр деңгээлине жеткирген усталар
              </h2>
            </div>
            <p className="text-[14px] text-[#9A9A9A] max-w-sm">
              Ар бир уста жеке консультациядан баштап, форма узакка бузулбай сакталышына чейин жооп берет.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BARBERS.map((barber) => (
              <article
                key={barber.id}
                className="flex flex-col bg-[#111113] border border-[#F5F5F5]/10 rounded-sm overflow-hidden"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#141416] relative">
                  <ResilientImage
                    src={barber.image}
                    alt={`${barber.name} — ${barber.role}`}
                    fallbackTitle={barber.name}
                    className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111113] to-transparent"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <div className="flex items-center gap-2 text-[12px] text-[#9A9A9A]">
                      <span>{barber.role}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {barber.experienceYears} жыл тажрыйба
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-light text-[#F5F5F5]">
                      {barber.name}
                    </h3>

                    <p className="mt-2 text-[13px] font-medium text-[#D4D4D4]">
                      {barber.specialty}
                    </p>

                    <p className="mt-3 text-[14px] leading-[1.6] text-[#9A9A9A]">
                      {barber.bio}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#F5F5F5]/10 flex items-center justify-between gap-4">
                    <span className="text-[12px] text-[#9A9A9A]">{barber.availableDays}</span>
                    <button
                      type="button"
                      onClick={() => onSelectBarber(barber)}
                      className="min-h-[40px] px-4 py-2 bg-[#F5F5F5]/5 hover:bg-[#D4D4D4] text-[#F5F5F5] hover:text-[#0B0B0C] border border-[#F5F5F5]/15 hover:border-[#D4D4D4] text-[13px] font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4D4D4]"
                    >
                      Устага жазылуу
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship Ritual & Adjacent Client Proof */}
      <section id="ritual" className="py-16 lg:py-24 bg-[#111113] border-b border-[#F5F5F5]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left: 4:3 Ritual Photograph */}
            <div className="lg:col-span-6 overflow-hidden rounded-sm border border-[#F5F5F5]/10 bg-[#0B0B0C]">
              <ResilientImage
                src="src/assets/images/ritual_hot_towel_shave_1796547595689.jpg"
                alt="Ысык сүлгү жана устара менен салттуу кыруу ритуалы"
                fallbackTitle="Салттуу кыруу ритуалы"
                className="w-full h-full min-h-[320px] object-cover"
              />
            </div>

            {/* Right: Ritual Details & Adjacent Proof */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div>
                <p className="text-[13px] text-[#D4D4D4] tracking-wide mb-2">
                  Атмосфера жана стандарт
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-light text-[#F5F5F5] leading-[1.15] text-balance">
                  Шашпаган тейлөө, арча жыты жана стерилдүү тактык
                </h2>
                <p className="mt-4 text-[15px] leading-[1.65] text-[#9A9A9A]">
                  Биздин отургучта шашылыш сөздөр болбойт. Ар бир сеанс жылуу эвкалипт жана кыргыз арчасынын буусуна басылган сүлгү, жаңы ачылуучу жапон Feather устарасы жана кааласаңыз — эспрессо же тоо чөп чайы менен коштолот.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#F5F5F5]/10">
                  <div>
                    <div className="text-[14px] font-semibold text-[#F5F5F5]">
                      3 баскычтуу стерилизация
                    </div>
                    <p className="mt-1 text-[13px] text-[#9A9A9A]">
                      Бардык металл шаймандар ар бир коноктон кийин автоклавдан өтөт.
                    </p>
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-[#F5F5F5]">
                      Тынч зал & Жеке жазуу
                    </div>
                    <p className="mt-1 text-[13px] text-[#9A9A9A]">
                      Тынч атмосфера жана алдын ала жазылуу менен кезексиз кабыл алуу.
                    </p>
                  </div>
                </div>
              </div>

              {/* Attributed Testimonials Adjacent to Standard Claims */}
              {TESTIMONIALS.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#F5F5F5]/10">
                {TESTIMONIALS.map((item) => (
                  <blockquote key={item.id} className="space-y-3">
                    <p className="text-[13px] leading-[1.6] text-[#F5F5F5]/90">
                      «{item.quote}»
                    </p>
                    <footer className="text-[12px] text-[#9A9A9A]">
                      <div className="font-semibold text-[#F5F5F5]">{item.author}</div>
                      <div>
                        {[item.role, item.company].filter(Boolean).join(' · ')}
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>
              )}

              <div>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="min-h-[42px] px-6 py-2.5 border border-[#D4D4D4] text-[#D4D4D4] hover:bg-[#D4D4D4] hover:text-[#0B0B0C] text-[13px] font-semibold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4D4D4]"
                >
                  Сеанска орун брондоо
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
