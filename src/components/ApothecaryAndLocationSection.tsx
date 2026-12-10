import { useState } from 'react';
import { Check, Copy, MapPin, Phone, Plus } from 'lucide-react';
import { APOTHECARY_ITEMS, ApothecaryItem, formatKgs } from '../data/barbershop';
import { ResilientImage } from './ResilientImage';
import { Reveal, TiltCard } from './motion';

interface ApothecaryAndLocationSectionProps {
  selectedProductIds: string[];
  onToggleProduct: (product: ApothecaryItem) => void;
  onOpenBooking: () => void;
}

export function ApothecaryAndLocationSection({
  selectedProductIds,
  onToggleProduct,
  onOpenBooking,
}: ApothecaryAndLocationSectionProps) {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const addressText = 'Бишкек ш., Эркиндик бульвары, 42';

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(addressText);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    }
  };

  return (
    <>
      {/* House Apothecary Section */}
      <section className="py-16 lg:py-24 bg-[#0B0B0C] border-b border-[#F4F1EA]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-[13px] text-[#C6A46C] tracking-wide mb-2">
                  Үйдө кам көрүү коллекциясы
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F1EA] leading-[1.15] text-balance">
                  Тоо чөптөрүнөн даярдалган автордук косметика
                </h2>
                <p className="mt-4 text-[15px] leading-[1.65] text-[#A6A29A]">
                  Сеанс учурунда колдонулган майларды жана глинаны өзүңүз менен ала кете аласыз. Керектүү каражатты белгилеп коюңуз — администратор сиз келгенде даярдап коёт.
                </p>
              </div>

              <div className="mt-8 divide-y divide-[#F4F1EA]/10 border-t border-b border-[#F4F1EA]/10">
                {APOTHECARY_ITEMS.map((item) => {
                  const isSelected = selectedProductIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="max-w-md">
                        <div className="flex items-center gap-2 text-[12px] text-[#A6A29A]">
                          <span className="font-mono tabular-nums">{item.volume}</span>
                        </div>
                        <h3 className="mt-1 font-display text-[20px] font-medium text-[#F4F1EA]">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-[13px] text-[#A6A29A]">{item.notes}</p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                        <span className="font-mono tabular-nums text-[15px] text-[#F4F1EA]">
                          {formatKgs(item.priceKgs)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleProduct(item)}
                          className={`min-h-[38px] px-3.5 py-1.5 text-[13px] font-medium rounded-sm border transition-colors duration-150 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46C] ${
                            isSelected
                              ? 'bg-[#C6A46C] text-[#0B0B0C] border-[#C6A46C] font-semibold'
                              : 'border-[#F4F1EA]/20 text-[#F4F1EA] hover:border-[#C6A46C]'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Кошулду</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Бронго кошуу</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {selectedProductIds.length > 0 && (
                <div className="mt-6 flex items-center justify-between gap-4">
                  <span className="text-[13px] text-[#A6A29A]">
                    Тандалган каражаттар:{' '}
                    <strong className="text-[#F4F1EA] font-mono tabular-nums">
                      {selectedProductIds.length}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="min-h-[40px] px-5 py-2 bg-[#C6A46C] hover:bg-[#D5B57E] text-[#0B0B0C] text-[13px] font-semibold rounded-sm transition-colors cursor-pointer"
                  >
                    Брондоону улантуу
                  </button>
                </div>
              )}
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <TiltCard max={6} className="rounded-sm">
                <div className="h-full overflow-hidden rounded-sm border border-[#F4F1EA]/10 bg-[#111113]">
                  <ResilientImage
                    src="src/assets/images/apothecary_grooming_bottles_1796547596615.jpg"
                    alt="УСТА барбершобунун сакал майы жана чач глинасы"
                    fallbackTitle="УСТА Апотека"
                    className="w-full h-full min-h-[320px] object-cover"
                  />
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bishkek Location & Contact */}
      <section id="location" className="py-16 lg:py-24 bg-[#111113]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="text-[13px] text-[#C6A46C] tracking-wide mb-2">
                Бишкектеги дарек
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F1EA] leading-[1.15] text-balance">
                Эркиндик бульварындагы жайлуу жай
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#A6A29A] max-w-lg">
                Чүй проспектиси менен Токтогул көчөсүнүн ортосундагы жашыл аллеяда жайгашкан. Коноктор үчүн короодо акысыз жеке унаа токтотуучу жай бар.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="min-h-[44px] px-6 py-2.5 bg-[#C6A46C] hover:bg-[#D5B57E] text-[#0B0B0C] text-[14px] font-semibold rounded-sm transition-colors cursor-pointer"
                >
                  Онлайн жазылуу
                </button>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="min-h-[44px] px-5 py-2.5 border border-[#F4F1EA]/20 hover:border-[#C6A46C] text-[#F4F1EA] text-[13px] font-medium rounded-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="w-4 h-4 text-[#C6A46C]" aria-hidden="true" />
                      <span>Дарек көчүрүлдү</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#A6A29A]" aria-hidden="true" />
                      <span>Даректи көчүрүү</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#0B0B0C] border border-[#F4F1EA]/10 p-6 sm:p-8 rounded-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[12px] text-[#A6A29A]">
                  <MapPin className="w-3.5 h-3.5 text-[#C6A46C]" aria-hidden="true" />
                  <span>Дарек</span>
                </div>
                <div className="text-[15px] font-medium text-[#F4F1EA]">
                  Эркиндик бульвары, 42
                </div>
                <div className="text-[13px] text-[#A6A29A]">
                  Биринчи кабат, жеке кире бериш · Бишкек 720040
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[12px] text-[#A6A29A]">
                  <Phone className="w-3.5 h-3.5 text-[#C6A46C]" aria-hidden="true" />
                  <span>Администратор</span>
                </div>
                <a
                  href="tel:+996555420800"
                  className="block font-mono tabular-nums text-[15px] font-medium text-[#F4F1EA] hover:text-[#C6A46C] transition-colors"
                >
                  +996 (555) 420-800
                </a>
                <div className="text-[13px] text-[#A6A29A]">
                  WhatsApp жана түз чалуулар
                </div>
              </div>

              <div className="sm:col-span-2 pt-5 border-t border-[#F4F1EA]/10 flex flex-wrap items-center justify-between gap-4 text-[13px]">
                <div>
                  <span className="text-[#A6A29A]">Иш графиги: </span>
                  <span className="font-mono tabular-nums text-[#F4F1EA]">
                    Күн сайын, 09:00 – 22:00
                  </span>
                </div>
                <div>
                  <span className="text-[#A6A29A]">Төлөм: </span>
                  <span className="text-[#F4F1EA]">Накталай, Visa/Mastercard, QR (MBank)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
