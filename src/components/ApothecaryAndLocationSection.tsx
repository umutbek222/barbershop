import { useState } from 'react';
import { AtSign, Check, Copy, MapPin, MessageCircle, Phone, Plus } from 'lucide-react';
import { APOTHECARY_ITEMS, ApothecaryItem, INSTAGRAM_HANDLE, INSTAGRAM_URL, SETTINGS, WHATSAPP_DISPLAY, WHATSAPP_URL, formatKgs, telHref } from '../data/barbershop';
import { ResilientImage } from './ResilientImage';
import { AddressMaps } from './AddressMaps';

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

  const addressText = SETTINGS.addressFull;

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
      <section className="py-16 lg:py-24 bg-[#0B0B0C] border-b border-[#F5F5F5]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-[13px] text-[#D4D4D4] tracking-wide mb-2">
                  Үйдө кам көрүү коллекциясы
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-light text-[#F5F5F5] leading-[1.15] text-balance">
                  Тоо чөптөрүнөн даярдалган автордук косметика
                </h2>
                <p className="mt-4 text-[15px] leading-[1.65] text-[#9A9A9A]">
                  Сеанс учурунда колдонулган майларды жана глинаны өзүңүз менен ала кете аласыз. Керектүү каражатты белгилеп коюңуз — администратор сиз келгенде даярдап коёт.
                </p>
              </div>

              <div className="mt-8 divide-y divide-[#F5F5F5]/10 border-t border-b border-[#F5F5F5]/10">
                {APOTHECARY_ITEMS.map((item) => {
                  const isSelected = selectedProductIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="max-w-md">
                        <div className="flex items-center gap-2 text-[12px] text-[#9A9A9A]">
                          <span className="font-mono tabular-nums">{item.volume}</span>
                        </div>
                        <h3 className="mt-1 font-display text-[20px] font-medium text-[#F5F5F5]">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-[13px] text-[#9A9A9A]">{item.notes}</p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                        <span className="font-mono tabular-nums text-[15px] text-[#F5F5F5]">
                          {formatKgs(item.priceKgs)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleProduct(item)}
                          className={`min-h-[38px] px-3.5 py-1.5 text-[13px] font-medium rounded-sm border transition-colors duration-150 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4D4D4] ${
                            isSelected
                              ? 'bg-[#D4D4D4] text-[#0B0B0C] border-[#D4D4D4] font-semibold'
                              : 'border-[#F5F5F5]/20 text-[#F5F5F5] hover:border-[#D4D4D4]'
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
                  <span className="text-[13px] text-[#9A9A9A]">
                    Тандалган каражаттар:{' '}
                    <strong className="text-[#F5F5F5] font-mono tabular-nums">
                      {selectedProductIds.length}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="min-h-[40px] px-5 py-2 bg-[#D4D4D4] hover:bg-[#FFFFFF] text-[#0B0B0C] text-[13px] font-semibold rounded-sm transition-colors cursor-pointer"
                  >
                    Брондоону улантуу
                  </button>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 overflow-hidden rounded-sm border border-[#F5F5F5]/10 bg-[#111113]">
              <ResilientImage
                src="src/assets/images/apothecary_grooming_bottles_1796547596615.jpg"
                alt="MEN SPACE барбершобунун кам көрүү каражаттары"
                fallbackTitle="MEN SPACE"
                className="w-full h-full min-h-[320px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bishkek Location & Contact */}
      <section id="location" className="py-16 lg:py-24 bg-[#111113]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="text-[13px] text-[#D4D4D4] tracking-wide mb-2">
                Бишкектеги дарек
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-light text-[#F5F5F5] leading-[1.15] text-balance">
                {SETTINGS.addressShort}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#9A9A9A] max-w-lg">
                Бизди 2ГИС картасынан оңой табасыз. Келерден мурун онлайн жазылып алыңыз.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="min-h-[44px] px-6 py-2.5 bg-[#D4D4D4] hover:bg-[#FFFFFF] text-[#0B0B0C] text-[14px] font-semibold rounded-sm transition-colors cursor-pointer"
                >
                  Онлайн жазылуу
                </button>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="min-h-[44px] px-5 py-2.5 border border-[#F5F5F5]/20 hover:border-[#D4D4D4] text-[#F5F5F5] text-[13px] font-medium rounded-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="w-4 h-4 text-[#D4D4D4]" aria-hidden="true" />
                      <span>Дарек көчүрүлдү</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#9A9A9A]" aria-hidden="true" />
                      <span>Даректи көчүрүү</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#0B0B0C] border border-[#F5F5F5]/10 p-6 sm:p-8 rounded-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[12px] text-[#9A9A9A]">
                  <MapPin className="w-3.5 h-3.5 text-[#D4D4D4]" aria-hidden="true" />
                  <span>Дарек</span>
                </div>
                <div className="text-[15px] font-medium text-[#F5F5F5]">
                  {SETTINGS.addressShort}
                </div>
                <div className="text-[13px] text-[#9A9A9A]">{SETTINGS.addressNote}</div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[12px] text-[#9A9A9A]">
                  <Phone className="w-3.5 h-3.5 text-[#D4D4D4]" aria-hidden="true" />
                  <span>Администратор</span>
                </div>
                <a
                  href={telHref(SETTINGS.phone)}
                  className="block font-mono tabular-nums text-[15px] font-medium text-[#F5F5F5] hover:text-[#D4D4D4] transition-colors"
                >
                  {SETTINGS.phoneDisplay}
                </a>
                <div className="text-[13px] text-[#9A9A9A]">Түз чалуулар</div>
              </div>

              {WHATSAPP_URL && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[12px] text-[#9A9A9A]">
                    <MessageCircle className="w-3.5 h-3.5 text-[#D4D4D4]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-mono tabular-nums text-[15px] font-medium text-[#F5F5F5] hover:text-[#D4D4D4] transition-colors"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                  <div className="text-[13px] text-[#9A9A9A]">Жазылуу жана суроолор</div>
                </div>
              )}

              {INSTAGRAM_URL && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[12px] text-[#9A9A9A]">
                    <AtSign className="w-3.5 h-3.5 text-[#D4D4D4]" aria-hidden="true" />
                    <span>Instagram</span>
                  </div>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[15px] font-medium text-[#F5F5F5] hover:text-[#D4D4D4] transition-colors break-all"
                  >
                    @{INSTAGRAM_HANDLE}
                  </a>
                  <div className="text-[13px] text-[#9A9A9A]">Иштерибиз жана жаңылыктар</div>
                </div>
              )}

              <div className="sm:col-span-2 pt-5 border-t border-[#F5F5F5]/10 flex flex-wrap items-center justify-between gap-4 text-[13px]">
                <div>
                  <span className="text-[#9A9A9A]">Иш графиги: </span>
                  <span className="font-mono tabular-nums text-[#F5F5F5]">
                    {SETTINGS.workDays}, {SETTINGS.workHours}
                  </span>
                </div>
                <div>
                  <span className="text-[#9A9A9A]">Төлөм: </span>
                  <span className="text-[#F5F5F5]">{SETTINGS.payment}</span>
                </div>
              </div>
            </div>
          </div>
          <AddressMaps />
        </div>
      </section>
    </>
  );
}
