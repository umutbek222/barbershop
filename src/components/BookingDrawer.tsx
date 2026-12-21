import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  APOTHECARY_ITEMS,
  BARBERS,
  SERVICES,
  BOOKING_WHATSAPP,
  SETTINGS,
  TIME_SLOTS,
  formatKgs,
  getUpcomingDays,
  isSlotTaken,
} from '../data/barbershop';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServiceId: string;
  onChangeServiceId: (id: string) => void;
  selectedBarberId: string;
  onChangeBarberId: (id: string) => void;
  selectedProductIds: string[];
  onToggleProductId: (id: string) => void;
}

interface ConfirmedBooking {
  whatsappUrl: string;
  serviceTitle: string;
  barberName: string;
  dateLabel: string;
  time: string;
  clientName: string;
  clientPhone: string;
  drink: string;
  totalKgs: number;
  productNames: string[];
}

const DRINKS = ['Эспрессо', 'Тоо чөп чайы', 'Суу'] as const;

export function BookingDrawer({
  isOpen,
  onClose,
  selectedServiceId,
  onChangeServiceId,
  selectedBarberId,
  onChangeBarberId,
  selectedProductIds,
  onToggleProductId,
}: BookingDrawerProps) {
  const days = useMemo(() => getUpcomingDays(6), []);
  const [selectedDateIso, setSelectedDateIso] = useState<string>(() => days[0]?.iso ?? '');
  const [selectedTime, setSelectedTime] = useState<string>('14:30');
  const [drink, setDrink] = useState<string>(DRINKS[0]);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('+996 ');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  const activeService = SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];
  const activeBarber = BARBERS.find((b) => b.id === selectedBarberId);
  const selectedProducts = APOTHECARY_ITEMS.filter((p) => selectedProductIds.includes(p.id));

  const productsSubtotal = selectedProducts.reduce((sum, item) => sum + item.priceKgs, 0);
  const totalKgs = activeService.priceKgs + productsSubtotal;

  // Keep the selected time on a free slot when the barber or the day changes.
  useEffect(() => {
    if (!isOpen) return;
    if (selectedTime && !isSlotTaken(selectedBarberId, selectedDateIso, selectedTime)) return;
    const firstFree = TIME_SLOTS.find((time) => !isSlotTaken(selectedBarberId, selectedDateIso, time));
    setSelectedTime(firstFree ?? '');
  }, [isOpen, selectedBarberId, selectedDateIso, selectedTime]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = clientName.trim();
    const digitsCount = clientPhone.replace(/\D/g, '').length;

    if (trimmedName.length < 2) {
      setFormError('Сураныч, аты-жөнүңүздү толук жазыңыз.');
      return;
    }
    if (digitsCount < 9) {
      setFormError('Байланыш номерин туура форматта киргизиңиз (+996 XXX XXX XXX).');
      return;
    }
    if (!selectedTime || isSlotTaken(selectedBarberId, selectedDateIso, selectedTime)) {
      setFormError('Бул күнү бош убакыт жок. Башка күндү же устаны тандаңыз.');
      return;
    }

    setFormError(null);
    const activeDay = days.find((d) => d.iso === selectedDateIso) ?? days[0];
    const barberName = activeBarber ? activeBarber.name : 'Биринчи бошогон уста';
    const productNames = selectedProducts.map((p) => p.name);
    const [y, mo, d] = selectedDateIso.split('-');
    const message = [
      'Саламатсызбы! Сайт аркылуу жазылуу:',
      `Кызмат: ${activeService.title}`,
      `Уста: ${barberName}`,
      `Күнү жана убактысы: ${activeDay.weekday}, ${d}.${mo}.${y} · ${selectedTime}`,
      `Аты-жөнү: ${trimmedName}`,
      `Телефон: ${clientPhone.trim()}`,
      `Суусундук: ${drink}`,
      ...(productNames.length ? [`Каражаттар: ${productNames.join(', ')}`] : []),
      `Жалпы сумма: ${formatKgs(totalKgs)}`,
    ].join('\n');
    const whatsappUrl = BOOKING_WHATSAPP
      ? `https://wa.me/${BOOKING_WHATSAPP}?text=${encodeURIComponent(message)}`
      : '';

    setConfirmed({
      whatsappUrl,
      serviceTitle: activeService.title,
      barberName,
      dateLabel: `${activeDay.weekday}, ${activeDay.dayLabel}`,
      time: selectedTime,
      clientName: trimmedName,
      clientPhone: clientPhone.trim(),
      drink,
      totalKgs,
      productNames,
    });
    if (whatsappUrl) window.open(whatsappUrl, '_blank', 'noopener');
  };

  const handleReset = () => {
    setConfirmed(null);
    setFormError(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-xl bg-white border-l border-[#171A20]/15 h-full overflow-y-auto flex flex-col justify-between">
        {/* Drawer Header */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-6 py-5 border-b border-[#171A20]/10 flex items-center justify-between gap-4">
          <div>
            <p className="text-[12px] text-[#171A20]">{SETTINGS.addressShort} · Бишкек</p>
            <h2
              id="booking-drawer-title"
              className="font-display text-2xl font-light text-[#171A20]"
            >
              {confirmed ? 'Арызыңыз даяр' : 'Сеанска жазылуу'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Жабуу"
            className="min-w-[42px] min-h-[42px] flex items-center justify-center border border-[#171A20]/15 hover:border-[#171A20] text-[#5C5E62] hover:text-[#171A20] rounded-[4px] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        {confirmed ? (
          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="p-5 bg-[#F4F4F4] border border-[#171A20]/40 rounded-[4px]">
                <div className="flex items-center gap-2 text-[13px] font-medium text-[#171A20]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {confirmed.whatsappUrl
                      ? 'Акыркы кадам: арызды WhatsApp аркылуу жөнөтүңүз'
                      : 'Жазылуу үчүн бизге чалыңыз'}
                  </span>
                </div>
                <p className="mt-2 text-[13px] text-[#5C5E62]">
                  {confirmed.whatsappUrl
                    ? 'Администратор убакытты текшерип, WhatsApp аркылуу ырастайт.'
                    : `Телефон: ${SETTINGS.phoneDisplay}`}
                </p>
                {confirmed.whatsappUrl ? (
                  <a
                    href={confirmed.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 min-h-[46px] w-full inline-flex items-center justify-center px-6 py-3 bg-[#171A20] hover:bg-[#393C41] text-white text-[14px] font-semibold rounded-[4px] transition-colors"
                  >
                    WhatsApp аркылуу жөнөтүү
                  </a>
                ) : (
                  <a
                    href={`tel:+${SETTINGS.phone.replace(/\D/g, '')}`}
                    className="mt-4 min-h-[46px] w-full inline-flex items-center justify-center px-6 py-3 bg-[#171A20] hover:bg-[#393C41] text-white text-[14px] font-semibold rounded-[4px] transition-colors"
                  >
                    Чалуу
                  </a>
                )}
              </div>

              <dl className="divide-y divide-[#171A20]/10 border-t border-b border-[#171A20]/10 text-[14px]">
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#5C5E62]">Кызмат</dt>
                  <dd className="text-right font-medium text-[#171A20]">
                    {confirmed.serviceTitle}
                  </dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#5C5E62]">Уста</dt>
                  <dd className="text-right font-medium text-[#171A20]">
                    {confirmed.barberName}
                  </dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#5C5E62]">Күнү жана убактысы</dt>
                  <dd className="text-right tabular-nums text-[#171A20]">
                    {confirmed.dateLabel} · {confirmed.time}
                  </dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#5C5E62]">Конок</dt>
                  <dd className="text-right text-[#171A20]">
                    {confirmed.clientName} ({confirmed.clientPhone})
                  </dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#5C5E62]">Суусундук</dt>
                  <dd className="text-right text-[#171A20]">{confirmed.drink}</dd>
                </div>
                {confirmed.productNames.length > 0 && (
                  <div className="py-3.5 flex justify-between gap-4">
                    <dt className="text-[#5C5E62]">Каражаттар</dt>
                    <dd className="text-right text-[#171A20]">
                      {confirmed.productNames.join(', ')}
                    </dd>
                  </div>
                )}
                <div className="py-4 flex justify-between gap-4 items-baseline">
                  <dt className="text-[#171A20] font-semibold">Жалпы сумма</dt>
                  <dd className="tabular-nums text-lg font-semibold text-[#171A20]">
                    {formatKgs(confirmed.totalKgs)}
                  </dd>
                </div>
              </dl>

              <p className="text-[13px] text-[#5C5E62]">
                Дарек: {SETTINGS.addressFull}.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#171A20]/10">
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 min-h-[44px] px-5 py-2.5 border border-[#171A20]/20 hover:border-[#171A20] text-[#171A20] text-[13px] font-medium rounded-[4px] transition-colors cursor-pointer"
              >
                Дагы жазылуу
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 min-h-[44px] px-5 py-2.5 bg-[#171A20] hover:bg-[#393C41] text-white text-[13px] font-semibold rounded-[4px] transition-colors cursor-pointer"
              >
                Бүттү
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-7 flex-1">
            {/* 1. Service */}
            <div className="space-y-2.5">
              <label
                htmlFor="booking-service"
                className="block text-[13px] font-medium text-[#171A20]"
              >
                1. Кызматты тандаңыз
              </label>
              <select
                id="booking-service"
                value={selectedServiceId}
                onChange={(e) => onChangeServiceId(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F4F4F4] border border-[#171A20]/15 focus:border-[#171A20] text-[#171A20] text-[14px] rounded-[4px] focus:outline-none"
              >
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.index}. {service.title} — {formatKgs(service.priceKgs)} (
                    {service.durationMin} мүн)
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Barber */}
            <div className="space-y-2.5">
              <span className="block text-[13px] font-medium text-[#171A20]">
                2. Устаны тандаңыз
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onChangeBarberId('any')}
                  className={`min-h-[44px] px-3.5 py-2 text-left text-[13px] rounded-[4px] border transition-colors cursor-pointer ${
                    selectedBarberId === 'any'
                      ? 'bg-[#171A20] text-white border-[#171A20] font-semibold'
                      : 'bg-[#F4F4F4] text-[#171A20] border-[#171A20]/15 hover:border-[#171A20]/60'
                  }`}
                >
                  Каалаган уста
                </button>
                {BARBERS.map((barber) => {
                  const isActive = selectedBarberId === barber.id;
                  return (
                    <button
                      key={barber.id}
                      type="button"
                      onClick={() => onChangeBarberId(barber.id)}
                      className={`min-h-[44px] px-3.5 py-2 text-left text-[13px] rounded-[4px] border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#171A20] text-white border-[#171A20] font-semibold'
                          : 'bg-[#F4F4F4] text-[#171A20] border-[#171A20]/15 hover:border-[#171A20]/60'
                      }`}
                    >
                      {barber.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Date */}
            <div className="space-y-2.5">
              <span className="block text-[13px] font-medium text-[#171A20]">
                3. Күндү белгилеңиз
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {days.map((day) => {
                  const isSelected = selectedDateIso === day.iso;
                  return (
                    <button
                      key={day.iso}
                      type="button"
                      onClick={() => setSelectedDateIso(day.iso)}
                      className={`min-h-[52px] px-2 py-2 flex flex-col items-center justify-center rounded-[4px] border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#171A20] text-white border-[#171A20]'
                          : 'bg-[#F4F4F4] text-[#171A20] border-[#171A20]/15 hover:border-[#171A20]/60'
                      }`}
                    >
                      <span
                        className={`text-[11px] ${
                          isSelected ? 'text-white/80 font-medium' : 'text-[#5C5E62]'
                        }`}
                      >
                        {day.weekday}
                      </span>
                      <span className="tabular-nums text-[12px] font-semibold mt-0.5">
                        {day.dayLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Time */}
            <div className="space-y-2.5">
              <span className="block text-[13px] font-medium text-[#171A20]">
                4. Бош убакыттар
              </span>
              {TIME_SLOTS.every((time) => isSlotTaken(selectedBarberId, selectedDateIso, time)) && (
                <p className="text-[13px] text-[#5C5E62]">
                  Бул күнү бош убакыт жок. Башка күндү же устаны тандаңыз.
                </p>
              )}
              <div className="grid grid-cols-4 gap-2">
                {TIME_SLOTS.map((time) => {
                  const isOccupied = isSlotTaken(selectedBarberId, selectedDateIso, time);
                  const isSelected = selectedTime === time && !isOccupied;

                  return (
                    <button
                      key={time}
                      type="button"
                      disabled={isOccupied}
                      onClick={() => setSelectedTime(time)}
                      className={`min-h-[40px] px-2 py-2 tabular-nums text-[13px] rounded-[4px] border transition-colors ${
                        isOccupied
                          ? 'bg-white text-[#5C5E62]/35 border-[#171A20]/5 line-through cursor-not-allowed'
                          : isSelected
                            ? 'bg-[#171A20] text-white border-[#171A20] font-semibold cursor-pointer'
                            : 'bg-[#F4F4F4] text-[#171A20] border-[#171A20]/15 hover:border-[#171A20]/60 cursor-pointer'
                      }`}
                    >
                      {time}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Complimentary Drink & Optional Apothecary */}
            <div className="space-y-3 pt-2 border-t border-[#171A20]/10">
              <span className="block text-[13px] font-medium text-[#171A20]">
                Кошумча суусундук (акысыз)
              </span>
              <div className="flex flex-wrap gap-2">
                {DRINKS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setDrink(item)}
                    className={`min-h-[36px] px-3.5 py-1.5 text-[12px] rounded-[4px] border transition-colors cursor-pointer ${
                      drink === item
                        ? 'bg-[#171A20] text-white border-[#171A20] font-semibold'
                        : 'bg-[#F4F4F4] text-[#5C5E62] border-[#171A20]/15 hover:text-[#171A20]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              {selectedProducts.length > 0 && (
                <div className="pt-2 space-y-2">
                  <span className="block text-[12px] text-[#5C5E62]">
                    Бронго кошулган каражаттар:
                  </span>
                  <div className="space-y-1.5">
                    {selectedProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between text-[13px] bg-[#F4F4F4] px-3 py-2 border border-[#171A20]/10 rounded-[4px]"
                      >
                        <span className="text-[#171A20]">{product.name}</span>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="tabular-nums text-[#171A20]">
                            {formatKgs(product.priceKgs)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onToggleProductId(product.id)}
                            aria-label={`${product.name} өчүрүү`}
                            className="text-[#5C5E62] hover:text-[#171A20] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 6. Contact Info */}
            <div className="space-y-4 pt-2 border-t border-[#171A20]/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="client-name"
                    className="block text-[12px] text-[#5C5E62] mb-1.5"
                  >
                    Аты-жөнүңүз
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    placeholder="Мисалы: Нурлан"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full min-h-[42px] px-3.5 py-2 bg-[#F4F4F4] border border-[#171A20]/15 focus:border-[#171A20] text-[#171A20] placeholder:text-[#5C5E62]/50 text-[14px] rounded-[4px] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="client-phone"
                    className="block text-[12px] text-[#5C5E62] mb-1.5"
                  >
                    Телефон номери
                  </label>
                  <input
                    id="client-phone"
                    type="tel"
                    required
                    placeholder="+996 555 123 456"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full min-h-[42px] px-3.5 py-2 tabular-nums bg-[#F4F4F4] border border-[#171A20]/15 focus:border-[#171A20] text-[#171A20] placeholder:text-[#5C5E62]/50 text-[14px] rounded-[4px] focus:outline-none"
                  />
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-[13px] text-[#E57373] bg-[#E57373]/10 border border-[#E57373]/30 px-3.5 py-2.5 rounded-[4px]"
                >
                  {formError}
                </p>
              )}
            </div>

            {/* Footer Submit */}
            <div className="pt-4 border-t border-[#171A20]/10 flex items-center justify-between gap-4">
              <div>
                <div className="text-[12px] text-[#5C5E62]">Болжолдуу баа</div>
                <div className="tabular-nums text-lg font-semibold text-[#171A20]">
                  {formatKgs(totalKgs)}
                </div>
              </div>

              <button
                type="submit"
                className="min-h-[46px] px-7 py-3 bg-[#171A20] hover:bg-[#393C41] text-white text-[14px] font-semibold rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E6AE1]"
              >
                Ырастоо
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
