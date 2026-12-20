import servicesContent from '../content/services.json';
import barbersContent from '../content/barbers.json';
import productsContent from '../content/products.json';
import reviewsContent from '../content/reviews.json';
import settingsContent from '../content/settings.json';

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
).map((b) => ({ ...b, experienceYears: Number(b.experienceYears) || 0 }));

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
}

export const SETTINGS: SiteSettings = settingsContent as SiteSettings;

/** Digits-only phone for tel: links, e.g. "+996555420800". */
export function telHref(phone: string): string {
  return `tel:+${phone.replace(/\D/g, '')}`;
}

export const TIME_SLOTS: { time: string; occupiedFor?: string[] }[] = [
  { time: '10:00' },
  { time: '11:30', occupiedFor: ['daniyar'] },
  { time: '13:00', occupiedFor: ['azamat'] },
  { time: '14:30' },
  { time: '16:00', occupiedFor: ['temirlan'] },
  { time: '17:30' },
  { time: '19:00', occupiedFor: ['azamat', 'daniyar'] },
  { time: '20:30' },
];

export function formatKgs(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} сом`;
}

export function getUpcomingDays(count = 6): { iso: string; weekday: string; dayLabel: string }[] {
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

  const result: { iso: string; weekday: string; dayLabel: string }[] = [];
  const base = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = d.toISOString().split('T')[0];
    const weekday = i === 0 ? 'Бүгүн' : i === 1 ? 'Эртең' : weekdaysKy[d.getDay()];
    const dayLabel = `${d.getDate()} ${monthsKy[d.getMonth()]}`;
    result.push({ iso, weekday, dayLabel });
  }
  return result;
}
