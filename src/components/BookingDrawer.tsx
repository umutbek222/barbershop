import { FormEvent, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, Copy, List, MapPin, Phone, Users, X } from 'lucide-react';
import { TwoGisMap } from './TwoGisMap';
import { Logo } from './Logo';
import {
  APOTHECARY_ITEMS,
  BARBERS,
  SERVICES,
  SERVICE_CATEGORIES,
  BOOKING_WHATSAPP,
  SETTINGS,
  TIME_SLOTS,
  formatKgs,
  isBreakTime,
  isSlotTaken,
  localIsoDate,
  INSTAGRAM_URL,
  WHATSAPP_URL,
  telHref,
} from '../data/barbershop';
import { LangSwitcher, useI18n, type UIKey } from '../i18n';
import { BrandBadge, WhatsAppIcon } from './BrandIcons';

const MAP_QUERY =
  Number.isFinite(SETTINGS.mapLat) && Number.isFinite(SETTINGS.mapLon)
    ? `${SETTINGS.mapLat},${SETTINGS.mapLon}`
    : SETTINGS.addressFull;
const MAP_GOOGLE = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;
const MAP_2GIS =
  Number.isFinite(SETTINGS.mapLat) && Number.isFinite(SETTINGS.mapLon)
    ? `https://2gis.kg/bishkek/geo/${SETTINGS.mapLon}%2C${SETTINGS.mapLat}?m=${SETTINGS.mapLon}%2C${SETTINGS.mapLat}%2F17`
    : `https://2gis.kg/bishkek/search/${encodeURIComponent(SETTINGS.addressFull)}`;
import { BarberAvatar } from './Initials';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServiceId: string;
  onChangeServiceId: (id: string) => void;
  selectedBarberId: string;
  onChangeBarberId: (id: string) => void;
  selectedProductIds: string[];
  onToggleProductId: (id: string) => void;
  /** Показать как целую страницу (без затемнения и кнопки «закрыть»). */
  page?: boolean;
}

interface ConfirmedBooking {
  whatsappUrl: string;
  serviceTitle: string;
  barberName: string;
  dateLabel: string;
  time: string;
  clientName: string;
  clientPhone: string;
  totalKgs: number;
  productNames: string[];
}

type Screen = 'menu' | 'master' | 'date' | 'services' | 'info';

const DAYS_AHEAD = 60;

function addDays(base: Date, n: number) {
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  d.setDate(d.getDate() + n);
  return d;
}
function fromIso(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function BookingDrawer({
  isOpen,
  onClose,
  selectedServiceId,
  onChangeServiceId,
  selectedBarberId,
  onChangeBarberId,
  selectedProductIds,
  onToggleProductId,
  page = false,
}: BookingDrawerProps) {
  const { t, p, weekday, dayLabel, duration, monthName, weekHeaders } = useI18n();

  const [screen, setScreen] = useState<Screen>('menu');
  const [serviceIds, setServiceIds] = useState<string[]>([]);
  const [dateIso, setDateIso] = useState<string>('');
  const [time, setTime] = useState<string>('');
  const [calMonth, setCalMonth] = useState(0); // 0 = текущий месяц
  const [expanded, setExpanded] = useState<string | null>(null);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('+996 ');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  const today = useMemo(() => addDays(new Date(), 0), [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps
  const allDates = useMemo(
    () => Array.from({ length: DAYS_AHEAD }, (_, i) => localIsoDate(addDays(today, i))),
    [today],
  );

  // При открытии: берём услугу/мастера, выбранные на сайте.
  useEffect(() => {
    if (!isOpen) return;
    setScreen('menu');
    setConfirmed(null);
    setFormError(null);
    setServiceIds((prev) => (selectedServiceId && !prev.includes(selectedServiceId) ? [selectedServiceId] : prev));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || page) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose, page]);

  const freeSlots = (barberId: string, iso: string) => TIME_SLOTS.filter((tm) => !isSlotTaken(barberId, iso, tm));
  const nearestFor = (barberId: string) => {
    for (const iso of allDates.slice(0, 14)) {
      const slots = freeSlots(barberId, iso);
      if (slots.length) return { iso, slots };
    }
    return null;
  };

  // На странице: при переходе между экранами — наверх.
  useEffect(() => {
    if (page) window.scrollTo({ top: 0 });
  }, [page, screen, confirmed]);

  // Если выбранное время стало занятым (сменили мастера) — сбрасываем.
  useEffect(() => {
    if (dateIso && time && isSlotTaken(selectedBarberId, dateIso, time)) setTime('');
  }, [selectedBarberId, dateIso, time]);

  if (!isOpen) return null;

  const services = SERVICES.filter((s) => serviceIds.includes(s.id));
  const activeBarber = BARBERS.find((b) => b.id === selectedBarberId);
  const selectedProducts = APOTHECARY_ITEMS.filter((item) => selectedProductIds.includes(item.id));
  const totalKgs =
    services.reduce((sum, s) => sum + s.priceKgs, 0) + selectedProducts.reduce((sum, item) => sum + item.priceKgs, 0);
  const totalMin = services.reduce((sum, s) => sum + s.durationMin, 0);

  const dayName = (iso: string) => {
    const idx = allDates.indexOf(iso);
    const d = fromIso(iso);
    return idx === 0 ? t('book.today') : idx === 1 ? t('book.tomorrow') : weekday(d);
  };
  const dateText = dateIso ? `${dayName(dateIso)}, ${dayLabel(fromIso(dateIso))}${time ? ` · ${time}` : ''}` : '';

  const ready = services.length > 0 && !!dateIso && !!time;

  const toggleService = (id: string) => {
    setServiceIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      if (next[0]) onChangeServiceId(next[0]);
      return next;
    });
  };

  const pickSlot = (barberId: string, iso: string, tm: string) => {
    onChangeBarberId(barberId);
    setDateIso(iso);
    setTime(tm);
    setScreen('menu');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = clientName.trim();
    if (!ready) {
      setFormError(t('book.chooseAll'));
      return;
    }
    if (trimmedName.length < 2) {
      setFormError(t('book.errName'));
      return;
    }
    if (clientPhone.replace(/\D/g, '').length < 9) {
      setFormError(t('book.errPhone'));
      return;
    }
    if (isSlotTaken(selectedBarberId, dateIso, time)) {
      setFormError(t('book.noSlots'));
      return;
    }
    setFormError(null);
    const barberName = activeBarber ? p(activeBarber, 'name') : t('book.firstFree');
    const serviceTitle = services.map((s) => p(s, 'title')).join(', ');
    const productNames = selectedProducts.map((item) => p(item, 'name'));
    const [y, mo, d] = dateIso.split('-');
    const message = [
      t('msg.hello'),
      `${t('book.service')}: ${serviceTitle}`,
      `${t('book.master')}: ${barberName}`,
      `${t('book.dateTime')}: ${weekday(fromIso(dateIso))}, ${d}.${mo}.${y} · ${time}`,
      `${t('msg.name')}: ${trimmedName}`,
      `${t('msg.phone')}: ${clientPhone.trim()}`,
      ...(productNames.length ? [`${t('book.products')}: ${productNames.join(', ')}`] : []),
      `${t('book.total')}: ${formatKgs(totalKgs)}`,
    ].join('\n');
    const whatsappUrl = BOOKING_WHATSAPP ? `https://wa.me/${BOOKING_WHATSAPP}?text=${encodeURIComponent(message)}` : '';
    setConfirmed({
      whatsappUrl,
      serviceTitle,
      barberName,
      dateLabel: `${dayName(dateIso)}, ${dayLabel(fromIso(dateIso))}`,
      time,
      clientName: trimmedName,
      clientPhone: clientPhone.trim(),
      totalKgs,
      productNames,
    });
    if (whatsappUrl) window.open(whatsappUrl, '_blank', 'noopener');
  };

  const titles: Record<Screen, string> = {
    menu: 'MEN SPACE',
    master: t('book.pickMaster'),
    date: t('book.pickDate'),
    services: t('book.pickServices'),
    info: 'MEN SPACE',
  };

  return (
    <div
      className={page ? 'min-h-[100svh] bg-[#EDEDED] flex justify-center' : 'fixed inset-0 z-50 flex justify-end'}
      {...(page ? {} : { role: 'dialog', 'aria-modal': true })}
      aria-labelledby="booking-drawer-title"
    >
      {!page && <div onClick={onClose} aria-hidden="true" className="fixed inset-0 bg-black/40 backdrop-blur-xs" />}

      <div
        className={
          page
            ? 'relative w-full max-w-[480px] min-h-[100svh] bg-white flex flex-col sm:shadow-[0_0_40px_rgba(0,0,0,0.08)]'
            : 'relative z-10 w-full max-w-[480px] bg-white h-full flex flex-col'
        }
      >
        {page && screen === 'menu' && !confirmed && <PageCover />}
        {/* Шапка */}
        <div
          className={`shrink-0 px-4 sm:px-6 flex items-center gap-3 ${
            page && screen === 'menu' && !confirmed
              ? 'relative -mt-6 pt-6 pb-1 rounded-t-[24px] bg-white'
              : `pt-4 pb-3 border-b border-[#171A20]/8 ${page ? 'sticky top-0 z-20 bg-white/95 backdrop-blur' : ''}`
          }`}
        >
          {screen !== 'menu' && !confirmed ? (
            <button
              type="button"
              onClick={() => setScreen('menu')}
              aria-label={t('book.back')}
              className="w-10 h-10 -ml-2 inline-flex items-center justify-center rounded-full hover:bg-[#171A20]/5 text-[#171A20] cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          ) : null}
          <div className="flex-1 min-w-0">
            <h2
              onClick={() => !confirmed && setScreen('info')}
              id="booking-drawer-title"
              className={`font-bold text-[#171A20] truncate ${
                page && screen === 'menu' && !confirmed ? 'text-[26px]' : 'text-[17px] font-semibold'
              }`}
            >
              {confirmed ? (
                t('book.ready')
              ) : (
                <button type="button" className="inline-flex items-center gap-1.5 cursor-pointer" aria-label={`MEN SPACE — ${t('info.about')}`}>
                  MEN SPACE
                  <ChevronDown className={page && screen === 'menu' ? 'w-6 h-6 text-[#5C5E62]' : 'w-4 h-4 text-[#5C5E62]'} />
                </button>
              )}
            </h2>
            <p className={`text-[#5C5E62] truncate ${page && screen === 'menu' && !confirmed ? 'mt-1 text-[14px]' : 'text-[13px]'}`}>
              {p(SETTINGS, 'addressShort')}
            </p>
          </div>
          {!page && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t('book.close')}
            className="w-10 h-10 inline-flex items-center justify-center rounded-full hover:bg-[#171A20]/5 text-[#5C5E62] hover:text-[#171A20] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          )}
        </div>

        {confirmed ? (
          <Success
            confirmed={confirmed}
            onAgain={() => setConfirmed(null)}
            onClose={() => {
              setConfirmed(null);
              setServiceIds([]);
              setDateIso('');
              setTime('');
              setScreen('menu');
              onClose();
            }}
          />
        ) : (
          <>
            <div className={page ? 'flex-1' : 'flex-1 overflow-y-auto'}>
              {screen !== 'menu' && screen !== 'info' && (
                <h3 className="px-4 sm:px-6 pt-5 text-[24px] font-bold text-[#171A20]">{titles[screen]}</h3>
              )}

              {/* ===== Главное меню ===== */}
              {screen === 'menu' && (
                <form id="booking-form" onSubmit={handleSubmit} className="px-4 sm:px-6 py-4">
                  <MenuRow
                    icon={<Users className="w-5 h-5" />}
                    label={t('book.pickMaster')}
                    value={activeBarber ? p(activeBarber, 'name') : selectedBarberId === 'any' && dateIso ? t('book.anyMaster') : ''}
                    avatar={activeBarber ? <BarberAvatar name={p(activeBarber, 'name')} image={activeBarber.image} dark className="w-full h-full" /> : undefined}
                    onClick={() => setScreen('master')}
                  />
                  <MenuRow
                    icon={<CalendarDays className="w-5 h-5" />}
                    label={t('book.pickDate')}
                    value={dateText}
                    onClick={() => {
                      if (!dateIso) {
                        const first = allDates.find((iso) => freeSlots(selectedBarberId, iso).length);
                        if (first) setDateIso(first);
                      }
                      setScreen('date');
                    }}
                  />
                  <MenuRow
                    icon={<List className="w-5 h-5" />}
                    label={t('book.pickServices')}
                    value={
                      services.length
                        ? `${services.map((s) => p(s, 'title')).join(', ')} · ${formatKgs(services.reduce((a, s) => a + s.priceKgs, 0))}`
                        : ''
                    }
                    onClick={() => setScreen('services')}
                  />

                  {selectedProducts.length > 0 && (
                    <div className="mt-4 rounded-[12px] bg-[#F4F4F4] p-4 space-y-2">
                      <p className="text-[13px] text-[#5C5E62]">{t('book.addedProducts')}</p>
                      {selectedProducts.map((item) => (
                        <div key={item.id} className="flex items-center justify-between gap-3 text-[14px]">
                          <span className="text-[#171A20]">{p(item, 'name')}</span>
                          <span className="flex items-center gap-3 shrink-0">
                            <span className="tabular-nums">{formatKgs(item.priceKgs)}</span>
                            <button
                              type="button"
                              onClick={() => onToggleProductId(item.id)}
                              aria-label={`${p(item, 'name')} — ${t('book.remove')}`}
                              className="text-[#5C5E62] hover:text-[#171A20] cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {ready && (
                    <div className="mt-6 space-y-3">
                      <p className="text-[15px] font-semibold text-[#171A20]">{t('book.contacts')}</p>
                      <input
                        id="client-name"
                        type="text"
                        autoComplete="name"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder={t('book.name')}
                        aria-label={t('book.name')}
                        className="w-full h-12 px-4 rounded-[12px] bg-[#F4F4F4] text-[15px] text-[#171A20] placeholder:text-[#5C5E62] outline-none focus:ring-2 focus:ring-[#171A20]"
                      />
                      <input
                        id="client-phone"
                        type="tel"
                        autoComplete="tel"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        aria-label={t('book.phone')}
                        className="w-full h-12 px-4 rounded-[12px] bg-[#F4F4F4] text-[15px] tabular-nums text-[#171A20] outline-none focus:ring-2 focus:ring-[#171A20]"
                      />
                    </div>
                  )}
                  {formError && (
                    <p role="alert" className="mt-4 text-[13px] text-[#C62828]">
                      {formError}
                    </p>
                  )}
                </form>
              )}

              {/* ===== Мастера ===== */}
              {screen === 'master' && (
                <div className="px-4 sm:px-6 py-4">
                  <button
                    type="button"
                    onClick={() => {
                      onChangeBarberId('any');
                      setScreen('menu');
                    }}
                    className="w-full flex items-center gap-4 py-3 text-left cursor-pointer"
                  >
                    <span className="w-12 h-12 rounded-full bg-[#F0F0F0] inline-flex items-center justify-center text-[#171A20] shrink-0">
                      <Users className="w-5 h-5" />
                    </span>
                    <span className="flex-1 text-[16px] text-[#171A20]">{t('book.anyMaster')}</span>
                    <Radio on={selectedBarberId === 'any'} />
                  </button>

                  {BARBERS.map((b) => {
                    const near = nearestFor(b.id);
                    return (
                      <div key={b.id} className={`py-4 border-t border-[#171A20]/8 ${near ? '' : 'opacity-45'}`}>
                        <button
                          type="button"
                          onClick={() => {
                            onChangeBarberId(b.id);
                            setScreen('menu');
                          }}
                          className="w-full flex items-center gap-4 text-left cursor-pointer"
                        >
                          <span className="w-12 h-12 rounded-full overflow-hidden bg-[#F0F0F0] shrink-0">
                            <BarberAvatar name={p(b, 'name')} image={b.image} className="w-full h-full" />
                          </span>
                          <span className="flex-1 min-w-0">
                            <span className="block text-[16px] text-[#171A20]">{p(b, 'name')}</span>
                            <span className="block text-[13px] text-[#5C5E62]">{p(b, 'role')}</span>
                          </span>
                          <Radio on={selectedBarberId === b.id} />
                        </button>
                        {near ? (
                          <>
                            <p className="mt-3 text-[13px] text-[#5C5E62]">
                              {t('book.nearest')}{' '}
                              <span className="font-semibold text-[#171A20]">
                                {dayName(near.iso)}
                                {allDates.indexOf(near.iso) > 1 ? `, ${dayLabel(fromIso(near.iso))}` : ''}:
                              </span>
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {near.slots.slice(0, 5).map((tm) => (
                                <Pill key={tm} onClick={() => pickSlot(b.id, near.iso, tm)}>
                                  {tm}
                                </Pill>
                              ))}
                            </div>
                          </>
                        ) : (
                          <p className="mt-2 text-[13px] text-[#5C5E62]">{t('book.noFreeSoon')}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* ===== Дата и время ===== */}
              {screen === 'date' && (
                <DateScreen
                  today={today}
                  calMonth={calMonth}
                  setCalMonth={setCalMonth}
                  allDates={allDates}
                  dateIso={dateIso}
                  setDateIso={(iso) => {
                    setDateIso(iso);
                    setTime('');
                  }}
                  time={time}
                  onPickTime={(tm) => {
                    setTime(tm);
                    setScreen('menu');
                  }}
                  freeSlots={(iso) => freeSlots(selectedBarberId, iso)}
                  isBreak={(iso) => TIME_SLOTS.some((tm) => isBreakTime(iso, tm))}
                  monthName={monthName}
                  weekHeaders={weekHeaders}
                  dayName={dayName}
                  dayLabel={(iso) => dayLabel(fromIso(iso))}
                  t={t}
                  breakNote={p(SETTINGS, 'breakNote')}
                />
              )}

              {/* ===== Услуги ===== */}
              {screen === 'info' && <InfoScreen />}

              {screen === 'services' && (
                <div className="px-4 sm:px-6 py-2">
                  {SERVICE_CATEGORIES.filter((c) => c.id !== 'all' && SERVICES.some((s) => s.category === c.id)).map((c) => (
                    <div key={c.id}>
                      <h4 className="pt-6 pb-1 text-[18px] font-bold text-[#171A20] uppercase tracking-wide">
                        {t(`cat.${c.id}` as UIKey)}
                      </h4>
                      {SERVICES.filter((s) => s.category === c.id).map((s) => {
                        const on = serviceIds.includes(s.id);
                        const desc = p(s, 'description');
                        const open = expanded === s.id;
                        return (
                          <div key={s.id} className="py-4 flex gap-4 border-b border-[#171A20]/8 last:border-b-0">
                            <div className="flex-1 min-w-0">
                              <button type="button" onClick={() => toggleService(s.id)} className="block text-left cursor-pointer">
                                <span className="block text-[17px] text-[#171A20]">{p(s, 'title')}</span>
                              </button>
                              <p className={`mt-1 text-[14px] text-[#5C5E62] ${open ? '' : 'line-clamp-1'}`}>
                                {duration(s.durationMin)}
                                {desc ? ` · ${desc}` : ''}
                              </p>
                              {desc && (
                                <button
                                  type="button"
                                  onClick={() => setExpanded(open ? null : s.id)}
                                  className="text-[13px] text-[#5C5E62] underline underline-offset-2 cursor-pointer"
                                >
                                  {open ? t('book.less') : t('book.more')}
                                </button>
                              )}
                              <p className="mt-2 text-[17px] font-semibold text-[#171A20] tabular-nums">{formatKgs(s.priceKgs)}</p>
                            </div>
                            <button
                              type="button"
                              role="checkbox"
                              aria-checked={on}
                              aria-label={p(s, 'title')}
                              onClick={() => toggleService(s.id)}
                              className={`mt-1 w-7 h-7 rounded-[8px] border-2 inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                                on ? 'bg-[#171A20] border-[#171A20] text-white' : 'border-[#171A20]/20 hover:border-[#171A20]/50'
                              }`}
                            >
                              {on && <Check className="w-4 h-4" strokeWidth={3} />}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {page && screen === 'menu' && <PageFooter />}
            {/* Нижняя кнопка */}
            <div
              className={`shrink-0 px-4 sm:px-6 py-4 bg-white ${
                page ? ((screen === 'menu' && ready) || screen === 'services' || screen === 'info' ? 'sticky bottom-0 border-t border-[#171A20]/8' : 'hidden') : 'border-t border-[#171A20]/8'
              }`}
            >
              {screen === 'services' ? (
                <BigButton key="continue" onClick={() => setScreen('menu')} disabled={!services.length}>
                  {services.length
                    ? `${t('book.continue')} · ${formatKgs(services.reduce((a, s) => a + s.priceKgs, 0))} · ${duration(totalMin)}`
                    : t('book.continue')}
                </BigButton>
              ) : screen === 'info' ? (
                <BigButton key="info" onClick={() => setScreen('menu')}>
                  {t('info.book')}
                </BigButton>
              ) : screen === 'menu' ? (
                ready ? (
                  <BigButton key="submit" type="submit" form="booking-form">
                    {`${t('book.submit')} · ${formatKgs(totalKgs)}`}
                  </BigButton>
                ) : (
                  <p className="text-center text-[13px] text-[#5C5E62]">{t('book.chooseAll')}</p>
                )
              ) : null}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function InfoScreen() {
  const { t, p } = useI18n();
  const [copied, setCopied] = useState(false);
  const addr = p(SETTINGS, 'addressFull');
  const hasMap = Number.isFinite(SETTINGS.mapLat) && Number.isFinite(SETTINGS.mapLon);
  const Row = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
    <div className="flex items-start gap-4 py-2.5 text-[16px] text-[#171A20]">
      <span className="mt-0.5 text-[#393C41] shrink-0">{icon}</span>
      <div className="min-w-0">{children}</div>
    </div>
  );
  return (
    <div className="px-4 sm:px-6 py-5">
      <div className="flex items-center gap-3">
        <Logo tone="dark" />
      </div>

      <div className="mt-4">
        <Row icon={<MapPin className="w-5 h-5" />}>{p(SETTINGS, 'addressShort')}</Row>
        <Row icon={<Clock className="w-5 h-5" />}>
          {p(SETTINGS, 'workDays')}: {SETTINGS.workHours}
          {p(SETTINGS, 'breakNote') && <span className="block text-[14px] text-[#5C5E62]">{p(SETTINGS, 'breakNote')}</span>}
        </Row>
      </div>

      <h4 className="mt-6 text-[15px] text-[#5C5E62]">{t('info.contacts')}</h4>
      <Row icon={<Phone className="w-5 h-5" />}>
        <a href={telHref(SETTINGS.phone)} className="tabular-nums hover:underline">
          {SETTINGS.phoneDisplay}
        </a>
      </Row>
      <div className="mt-1 ml-9 flex gap-3">
        {WHATSAPP_URL && (
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
            className="w-14 h-12 rounded-[12px] bg-[#F4F4F4] inline-flex items-center justify-center hover:bg-[#EAEAEA]">
            <BrandBadge brand="whatsapp" size="sm" />
          </a>
        )}
        {INSTAGRAM_URL && (
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
            className="w-14 h-12 rounded-[12px] bg-[#F4F4F4] inline-flex items-center justify-center hover:bg-[#EAEAEA]">
            <BrandBadge brand="instagram" size="sm" />
          </a>
        )}
      </div>

      <h4 className="mt-8 text-[22px] font-bold text-[#171A20]">{t('info.about')}</h4>
      <p className="mt-2 text-[15px] leading-relaxed text-[#393C41]">{t('about.subtitle')}</p>
      <ul className="mt-3 space-y-2 text-[15px] text-[#393C41]">
        {(['f1', 'f2', 'f3'] as const).map((f) => (
          <li key={f}>
            <span className="font-semibold text-[#171A20]">{t(`about.${f}.title` as UIKey)}.</span> {t(`about.${f}.text` as UIKey)}
          </li>
        ))}
      </ul>

      <h4 className="mt-8 text-[22px] font-bold text-[#171A20]">{t('info.location')}</h4>
      <div className="mt-2 flex items-center gap-4 py-2 text-[16px] text-[#171A20]">
        <MapPin className="w-5 h-5 text-[#393C41] shrink-0" />
        <span className="flex-1 min-w-0">{p(SETTINGS, 'addressShort')}</span>
        <button
          type="button"
          aria-label={t('info.copy')}
          onClick={() => {
            navigator.clipboard?.writeText(addr).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            });
          }}
          className="text-[#5C5E62] hover:text-[#171A20] cursor-pointer inline-flex items-center gap-1 text-[13px]"
        >
          {copied ? t('info.copied') : <Copy className="w-5 h-5" />}
        </button>
      </div>
      {hasMap && (
        <div className="mt-2 h-[200px] rounded-[14px] overflow-hidden border border-[#171A20]/8 relative z-0">
          <TwoGisMap lat={SETTINGS.mapLat as number} lon={SETTINGS.mapLon as number} label="MEN SPACE" />
        </div>
      )}
      <p className="mt-3 text-[14px] text-[#5C5E62]">
        <a href={MAP_2GIS} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">2ГИС</a>
        {' · '}
        <a href={MAP_GOOGLE} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Google Maps</a>
      </p>
    </div>
  );
}

function PageCover() {
  return (
    <div className="relative h-[170px] sm:h-[200px] bg-[#DADADA] overflow-hidden shrink-0">
      <img
        src="src/assets/images/hero_barbershop_bishkek_1796547595081.jpg"
        alt="MEN SPACE"
        className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 to-transparent" aria-hidden="true" />
      <div className="absolute top-3 right-3 rounded-[8px] bg-black/45 backdrop-blur-sm p-0.5">
        <LangSwitcher tone="light" />
      </div>
    </div>
  );
}

function PageFooter() {
  const { t, p } = useI18n();
  return (
    <div className="mt-auto px-4 sm:px-6 pt-10 pb-4 flex flex-col items-center gap-4 text-center">
      <div className="flex items-center gap-3">
        {WHATSAPP_URL && (
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <BrandBadge brand="whatsapp" size="sm" />
          </a>
        )}
        {INSTAGRAM_URL && (
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <BrandBadge brand="instagram" size="sm" />
          </a>
        )}
        <a
          href={telHref(SETTINGS.phone)}
          aria-label={t('loc.phone')}
          className="w-8 h-8 rounded-full bg-[#171A20] text-white inline-flex items-center justify-center"
        >
          <Phone className="w-4 h-4" />
        </a>
      </div>
      <p className="text-[13px] text-[#5C5E62]">
        {SETTINGS.workHours} · {p(SETTINGS, 'workDays')}
        {p(SETTINGS, 'breakNote') ? <><br />{p(SETTINGS, 'breakNote')}</> : null}
      </p>
      <p className="text-[13px] text-[#5C5E62]">
        <a href={MAP_2GIS} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          2ГИС
        </a>
        {' · '}
        <a href={MAP_GOOGLE} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          Google Maps
        </a>
      </p>
    </div>
  );
}

function MenuRow({
  icon,
  label,
  value,
  avatar,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  avatar?: ReactNode;
  onClick: () => void;
}) {
  return (
    <button type="button" onClick={onClick} className="w-full flex items-center gap-4 py-3.5 text-left group cursor-pointer">
      <span
        className={`w-12 h-12 rounded-full overflow-hidden inline-flex items-center justify-center shrink-0 ${
          value ? 'bg-[#171A20] text-white' : 'bg-[#F0F0F0] text-[#171A20]'
        }`}
      >
        {avatar ?? icon}
      </span>
      <span className="flex-1 min-w-0">
        <span className={`block ${value ? 'text-[13px] text-[#5C5E62]' : 'text-[16px] text-[#171A20]'}`}>{label}</span>
        {value && <span className="block text-[16px] text-[#171A20] truncate">{value}</span>}
      </span>
      <ChevronRight className="w-5 h-5 text-[#5C5E62] group-hover:text-[#171A20] shrink-0" />
    </button>
  );
}

function Radio({ on }: { on: boolean }) {
  return (
    <span
      className={`w-6 h-6 rounded-full border-2 shrink-0 inline-flex items-center justify-center ${
        on ? 'border-[#171A20]' : 'border-[#171A20]/20'
      }`}
      aria-hidden="true"
    >
      {on && <span className="w-3 h-3 rounded-full bg-[#171A20]" />}
    </span>
  );
}

function Pill({ children, onClick, active }: { children: ReactNode; onClick: () => void; active?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-w-[64px] h-10 px-4 rounded-full text-[15px] tabular-nums transition-colors cursor-pointer ${
        active ? 'bg-[#171A20] text-white' : 'bg-[#F0F0F0] text-[#171A20] hover:bg-[#E2E2E2]'
      }`}
    >
      {children}
    </button>
  );
}

function BigButton({
  children,
  onClick,
  disabled,
  type = 'button',
  form,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit';
  form?: string;
}) {
  return (
    <button
      type={type}
      form={form}
      onClick={onClick}
      disabled={disabled}
      className="w-full min-h-[52px] px-5 rounded-[14px] bg-[#171A20] text-white text-[15px] font-semibold transition-colors hover:bg-[#393C41] disabled:bg-[#E2E2E2] disabled:text-[#5C5E62] cursor-pointer disabled:cursor-default"
    >
      {children}
    </button>
  );
}

function DateScreen(props: {
  today: Date;
  calMonth: number;
  setCalMonth: (n: number) => void;
  allDates: string[];
  dateIso: string;
  setDateIso: (iso: string) => void;
  time: string;
  onPickTime: (tm: string) => void;
  freeSlots: (iso: string) => string[];
  isBreak: (iso: string) => boolean;
  monthName: (d: Date) => string;
  weekHeaders: string[];
  dayName: (iso: string) => string;
  dayLabel: (iso: string) => string;
  t: (k: UIKey) => string;
  breakNote: string;
}) {
  const { today, calMonth, setCalMonth, allDates, dateIso, setDateIso, time, onPickTime, freeSlots, t } = props;
  const first = new Date(today.getFullYear(), today.getMonth() + calMonth, 1);
  const lastDate = fromIso(allDates[allDates.length - 1]);
  const maxMonth = (lastDate.getFullYear() - today.getFullYear()) * 12 + lastDate.getMonth() - today.getMonth();
  const lead = (first.getDay() + 6) % 7; // понедельник первым
  const daysInMonth = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const cells: (string | null)[] = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => localIsoDate(new Date(first.getFullYear(), first.getMonth(), i + 1))),
  ];
  const slots = dateIso ? freeSlots(dateIso) : [];
  const nearest = allDates.find((iso) => iso > dateIso && freeSlots(iso).length);

  return (
    <div className="px-4 sm:px-6 py-4">
      <div className="flex items-center justify-between">
        <span className="text-[17px] font-semibold text-[#171A20]">
          {props.monthName(first)} {first.getFullYear() !== today.getFullYear() ? first.getFullYear() : ''}
        </span>
        <div className="flex gap-1">
          <button
            type="button"
            aria-label="‹"
            disabled={calMonth <= 0}
            onClick={() => setCalMonth(calMonth - 1)}
            className="w-9 h-9 rounded-full inline-flex items-center justify-center hover:bg-[#171A20]/5 disabled:opacity-30 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="›"
            disabled={calMonth >= maxMonth}
            onClick={() => setCalMonth(calMonth + 1)}
            className="w-9 h-9 rounded-full inline-flex items-center justify-center hover:bg-[#171A20]/5 disabled:opacity-30 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-7 text-center text-[12px] text-[#5C5E62]">
        {props.weekHeaders.map((w) => (
          <span key={w} className="py-1">
            {w}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {cells.map((iso, i) => {
          if (!iso) return <span key={`e${i}`} />;
          const inRange = allDates.includes(iso);
          const free = inRange && freeSlots(iso).length > 0;
          const sel = iso === dateIso;
          return (
            <button
              key={iso}
              type="button"
              disabled={!inRange}
              onClick={() => setDateIso(iso)}
              className={`mx-auto w-10 h-10 rounded-full text-[15px] tabular-nums transition-colors ${
                sel
                  ? 'bg-[#171A20] text-white'
                  : free
                    ? 'text-[#171A20] hover:bg-[#F0F0F0] cursor-pointer'
                    : inRange
                      ? 'text-[#5C5E62]/50 line-through cursor-pointer'
                      : 'text-[#5C5E62]/30'
              }`}
            >
              {Number(iso.slice(8))}
            </button>
          );
        })}
      </div>

      {dateIso && (
        <div className="mt-6">
          <p className="text-[15px] font-semibold text-[#171A20]">
            {props.dayName(dateIso)}, {props.dayLabel(dateIso)}
          </p>
          {props.breakNote && props.isBreak(dateIso) && <p className="mt-1 text-[13px] text-[#5C5E62]">{props.breakNote}</p>}
          {slots.length ? (
            <div className="mt-3 grid grid-cols-4 gap-2">
              {slots.map((tm) => (
                <Pill key={tm} active={tm === time} onClick={() => onPickTime(tm)}>
                  {tm}
                </Pill>
              ))}
            </div>
          ) : (
            <div className="mt-3 rounded-[12px] bg-[#F4F4F4] p-4 text-center">
              <p className="text-[15px] text-[#171A20]">{t('book.dayFull')}</p>
              {nearest && (
                <>
                  <p className="mt-2 text-[13px] text-[#5C5E62]">
                    {t('book.nearestDate')} {props.dayName(nearest)}, {props.dayLabel(nearest)}
                  </p>
                  <button
                    type="button"
                    onClick={() => setDateIso(nearest)}
                    className="mt-3 h-10 px-5 rounded-full bg-[#171A20] text-white text-[14px] font-medium cursor-pointer"
                  >
                    {t('book.goNearest')}
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Success({
  confirmed,
  onAgain,
  onClose,
}: {
  confirmed: ConfirmedBooking;
  onAgain: () => void;
  onClose: () => void;
}) {
  const { t, p } = useI18n();
  const rows: [string, string][] = [
    [t('book.service'), confirmed.serviceTitle],
    [t('book.master'), confirmed.barberName],
    [t('book.dateTime'), `${confirmed.dateLabel} · ${confirmed.time}`],
    [t('book.client'), `${confirmed.clientName} (${confirmed.clientPhone})`],
    ...(confirmed.productNames.length ? ([[t('book.products'), confirmed.productNames.join(', ')]] as [string, string][]) : []),
  ];
  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
      <div className="rounded-[14px] bg-[#F4F4F4] p-5">
        <p className="flex items-center gap-2 text-[15px] font-semibold text-[#171A20]">
          <Check className="w-5 h-5" />
          {confirmed.whatsappUrl ? t('book.lastStep') : t('book.callUs')}
        </p>
        <p className="mt-2 text-[14px] text-[#5C5E62]">
          {confirmed.whatsappUrl ? t('book.adminConfirms') : `${t('loc.phone')}: ${SETTINGS.phoneDisplay}`}
        </p>
        {confirmed.whatsappUrl ? (
          <a
            href={confirmed.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 min-h-[52px] w-full inline-flex items-center justify-center gap-2 rounded-[14px] bg-[#25D366] hover:bg-[#1EBE5A] text-white text-[15px] font-semibold transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5" />
            {t('book.sendWhatsapp')}
          </a>
        ) : (
          <a
            href={`tel:+${SETTINGS.phone.replace(/\D/g, '')}`}
            className="mt-4 min-h-[52px] w-full inline-flex items-center justify-center rounded-[14px] bg-[#171A20] text-white text-[15px] font-semibold"
          >
            {t('book.call')}
          </a>
        )}
      </div>

      <dl className="text-[15px]">
        {rows.map(([k, v]) => (
          <div key={k} className="py-3 flex justify-between gap-4 border-b border-[#171A20]/8">
            <dt className="text-[#5C5E62]">{k}</dt>
            <dd className="text-right text-[#171A20]">{v}</dd>
          </div>
        ))}
        <div className="py-4 flex justify-between gap-4 items-baseline">
          <dt className="font-semibold text-[#171A20]">{t('book.total')}</dt>
          <dd className="text-[18px] font-semibold tabular-nums text-[#171A20]">{formatKgs(confirmed.totalKgs)}</dd>
        </div>
      </dl>
      <p className="text-[13px] text-[#5C5E62]">
        {t('book.addressLabel')}: {p(SETTINGS, 'addressFull')}.
      </p>

      <div className="mt-auto flex gap-3">
        <button
          type="button"
          onClick={onAgain}
          className="flex-1 min-h-[48px] rounded-[14px] bg-[#F0F0F0] text-[#171A20] text-[14px] font-medium cursor-pointer"
        >
          {t('book.again')}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="flex-1 min-h-[48px] rounded-[14px] bg-[#171A20] text-white text-[14px] font-semibold cursor-pointer"
        >
          {t('book.done')}
        </button>
      </div>
    </div>
  );
}
