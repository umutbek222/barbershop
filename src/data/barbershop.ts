import servicesContent from '../content/services.json';
import barbersContent from '../content/barbers.json';
import productsContent from '../content/products.json';
import reviewsContent from '../content/reviews.json';
import settingsContent from '../content/settings.json';
import scheduleContent from '../content/schedule.json';

export type ServiceCategory = 'all' | 'haircut' | 'beard' | 'ritual' | 'care';

export interface ServiceItem {
  id: string;
  index: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  title: string;
  description: string;
  durationMin: number;
  priceKgs: number;
}

export interface BarberProfile {
  id: string;
  name: string;
  role: string;
  experienceYears: number;
  specialty: string;
  bio: string;
  image: string;
  availableDays: string;
}

export interface ApothecaryItem {
  id: string;
  name: string;
  volume: string;
  notes: string;
  priceKgs: number;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Баары' },
  { id: 'haircut', label: 'Чач кыркыруу' },
  { id: 'beard', label: 'Сакал & Кыруу' },
  { id: 'ritual', label: 'Комплекстер' },
  { id: 'care', label: 'Кам көрүү' },
];

// Content is edited in the admin panel (/admin) and stored in src/content/*.json.

/** The admin saves uploads as "/uploads/x.jpg"; the site lives under a sub-path, so make it relative. */
function relativeUrl(url: string): string {
  return /^https?:\/\//.test(url) ? url : url.replace(/^\/+/, '');
}
function slug(text: string, fallback: string): string {
  const s = text
    .toLowerCase()
    .replace(/[^a-z0-9а-яёөүң]+/gi, '-')
    .replace(/^-+|-+$/g, '');
  return s || fallback;
}

function withIds<T extends { id?: string }>(items: T[], key: (item: T) => string, prefix: string) {
  const seen = new Set<string>();
  return items.map((item, i) => {
    let id = item.id || slug(key(item), `${prefix}-${i + 1}`);
    while (seen.has(id)) id = `${id}-${i + 1}`;
    seen.add(id);
    return { ...item, id };
  });
}

const CATEGORY_LABELS = Object.fromEntries(SERVICE_CATEGORIES.map((c) => [c.id, c.label])) as Record<
  ServiceCategory,
  string
>;

export const SERVICES: ServiceItem[] = withIds(
  servicesContent.items as Omit<ServiceItem, 'index' | 'categoryLabel'>[],
  (s) => s.title,
  'service',
).map((s, i) => ({
  ...s,
  index: String(i + 1).padStart(2, '0'),
  categoryLabel: CATEGORY_LABELS[s.category] ?? '',
  durationMin: Number(s.durationMin) || 0,
  priceKgs: Number(s.priceKgs) || 0,
}));

export const BARBERS: BarberProfile[] = withIds(
  barbersContent.items as BarberProfile[],
  (b) => b.name,
  'barber',
).map((b) => ({ ...b, image: relativeUrl(b.image), experienceYears: Number(b.experienceYears) || 0 }));

export const APOTHECARY_ITEMS: ApothecaryItem[] = withIds(
  productsContent.items as ApothecaryItem[],
  (p) => p.name,
  'product',
).map((p) => ({ ...p, priceKgs: Number(p.priceKgs) || 0 }));

export const TESTIMONIALS: TestimonialItem[] = withIds(
  reviewsContent.items as TestimonialItem[],
  (r) => r.author,
  'review',
);

export interface SiteSettings {
  phoneDisplay: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  addressShort: string;
  addressFull: string;
  addressNote: string;
  workDays: string;
  workHours: string;
  payment: string;
  mapLat?: number;
  mapLon?: number;
  twoGisFirmId?: string;
  breaks?: { weekday: number | string; from: string; to: string }[];
  breakNote?: string;
}

export const SETTINGS: SiteSettings = settingsContent as SiteSettings;

/** Digits-only phone for tel: links, e.g. "+996555420800". */
export function telHref(phone: string): string {
  return `tel:+${phone.replace(/\D/g, '')}`;
}

/** Booking grid shown in the booking drawer. */
export const TIME_SLOTS: string[] = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00', '20:30'];

interface BusyEntry {
  date: string;
  barber?: string;
  allDay?: boolean;
  times?: string[];
  note?: string;
}

/** Busy times entered in the admin panel ("Занятое время"). */
const BUSY: BusyEntry[] = ((scheduleContent as { busy?: BusyEntry[] }).busy ?? []).map((b) => ({
  ...b,
  date: String(b.date ?? '').slice(0, 10),
  barber: (b.barber ?? '').trim(),
  times: Array.isArray(b.times) ? b.times : [],
}));

/** True when this barber is busy at this date and time (an entry without a barber means everyone). */
export function isBarberBusy(barber: BarberProfile, dateIso: string, time: string): boolean {
  return BUSY.some(
    (b) =>
      b.date === dateIso &&
      (!b.barber || b.barber === barber.name || b.barber === barber.id) &&
      (b.allDay || b.times!.includes(time)),
  );
}

/** True when the slot can't be booked: in the past, or the chosen barber (or every barber) is busy. */
const toMin = (t: string) => {
  const [h, m] = String(t).split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
};

/** Перерыв салона (например, пятница 13:00–14:30) — запись на это время закрыта. */
export function isBreakTime(dateIso: string, time: string): boolean {
  const [y, mo, d] = dateIso.split('-').map(Number);
  const weekday = new Date(y, mo - 1, d).getDay(); // 0 = жекшемби, 5 = жума
  const t = toMin(time);
  return (SETTINGS.breaks ?? []).some(
    (b) => Number(b.weekday) === weekday && t >= toMin(b.from) && t < toMin(b.to),
  );
}

export function isSlotTaken(barberId: string, dateIso: string, time: string, now = new Date()): boolean {
  if (isBreakTime(dateIso, time)) return true;
  if (dateIso === localIsoDate(now)) {
    const [h, m] = time.split(':').map(Number);
    if (h * 60 + m <= now.getHours() * 60 + now.getMinutes()) return true;
  }
  if (barberId === 'any') return BARBERS.every((b) => isBarberBusy(b, dateIso, time));
  const barber = BARBERS.find((b) => b.id === barberId);
  return barber ? isBarberBusy(barber, dateIso, time) : false;
}

/** WhatsApp number that receives bookings (digits only), or '' if not set in the admin panel. */
export const BOOKING_WHATSAPP = String(SETTINGS.whatsapp ?? '').replace(/\D/g, '');
export const WHATSAPP_URL = BOOKING_WHATSAPP ? `https://wa.me/${BOOKING_WHATSAPP}` : '';
export const WHATSAPP_DISPLAY = BOOKING_WHATSAPP.length === 12
  ? `+${BOOKING_WHATSAPP.slice(0, 3)} ${BOOKING_WHATSAPP.slice(3, 6)} ${BOOKING_WHATSAPP.slice(6, 9)} ${BOOKING_WHATSAPP.slice(9)}`
  : BOOKING_WHATSAPP ? `+${BOOKING_WHATSAPP}` : '';
const igRaw = String(SETTINGS.instagram ?? '').trim();
export const INSTAGRAM_HANDLE = igRaw
  .replace(/^https?:\/\/(www\.)?instagram\.com\//i, '')
  .replace(/^@/, '')
  .split(/[/?#]/)[0];
export const INSTAGRAM_URL = INSTAGRAM_HANDLE ? `https://www.instagram.com/${INSTAGRAM_HANDLE}/` : '';

export function localIsoDate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

let currencyWord = 'сом';
/** Вызывается при смене языка: «сом» или «som». */
export function setCurrencyLang(lang: string) {
  currencyWord = lang === 'en' ? 'som' : 'сом';
}

export function formatKgs(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ${currencyWord}`;
}

export function getUpcomingDays(count = 6): { iso: string; weekday: string; dayLabel: string; date: Date; offset: number }[] {
  const weekdaysKy = ['Жек', 'Дүй', 'Шей', 'Шар', 'Бей', 'Жум', 'Ише'];
  const monthsKy = [
    'янв',
    'фев',
    'мар',
    'апр',
    'май',
    'июн',
    'июл',
    'авг',
    'сен',
    'окт',
    'ноя',
    'дек',
  ];

  const result: { iso: string; weekday: string; dayLabel: string; date: Date; offset: number }[] = [];
  const base = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = localIsoDate(d);
    const weekday = i === 0 ? 'Бүгүн' : i === 1 ? 'Эртең' : weekdaysKy[d.getDay()];
    const dayLabel = `${d.getDate()} ${monthsKy[d.getMonth()]}`;
    result.push({ iso, weekday, dayLabel, date: d, offset: i });
  }
  return result;
}
