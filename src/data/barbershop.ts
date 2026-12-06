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

export const SERVICES: ServiceItem[] = [
  {
    id: 'classic-haircut',
    index: '01',
    category: 'haircut',
    categoryLabel: 'Чач кыркыруу',
    title: 'Архитектуралык чач кыркыруу',
    description:
      'Баш түзүлүшүнө ылайык кайчы жана машинка менен так формалоо, баш жуу жана матовый жасалгалоо.',
    durationMin: 60,
    priceKgs: 1500,
  },
  {
    id: 'executive-fade',
    index: '02',
    category: 'haircut',
    categoryLabel: 'Чач кыркыруу',
    title: 'Кроп же классикалык фейд',
    description:
      'Жумшак өткөөлдүү таза скин-фейд, кырларын устара менен тегиздөө жана сергитүүчү тоник.',
    durationMin: 45,
    priceKgs: 1300,
  },
  {
    id: 'beard-architecture',
    index: '03',
    category: 'beard',
    categoryLabel: 'Сакал & Кыруу',
    title: 'Сакал формалоо жана контур',
    description:
      'Бет түзүлүшүнө жараша сакал сызыгын куруу, арча майы кошулган ысык сүлгү жана муздак компресс.',
    durationMin: 45,
    priceKgs: 1100,
  },
  {
    id: 'royal-hot-towel-shave',
    index: '04',
    category: 'beard',
    categoryLabel: 'Сакал & Кыруу',
    title: 'Падышалык ысык сүлгү кыруу',
    description:
      'Үч баскычтуу буулоо, сандал көбүгү, бир жолку жапон устарасы жана тынчтандыруучу бальзам.',
    durationMin: 45,
    priceKgs: 1200,
  },
  {
    id: 'usta-signature-complex',
    index: '05',
    category: 'ritual',
    categoryLabel: 'Комплекстер',
    title: '«УСТА» толук комплекси',
    description:
      'Жеке чач кыркыруу, сакал формалоо, ысык сүлгү ритуалы жана баш терисин терең тазалоо.',
    durationMin: 90,
    priceKgs: 2400,
  },
  {
    id: 'father-and-son',
    index: '06',
    category: 'ritual',
    categoryLabel: 'Комплекстер',
    title: 'Ата жана уул (эки орун)',
    description:
      'Эки кардар үчүн удаалаш же катарлаш отургучта классикалык чач кыркыруу жана жасалгалоо.',
    durationMin: 90,
    priceKgs: 2500,
  },
  {
    id: 'charcoal-detox-mask',
    index: '07',
    category: 'care',
    categoryLabel: 'Кам көрүү',
    title: 'Бет терисине кара көмүр ритуалы',
    description:
      'Шаар чаңынан тазалоочу минералдык маска, буулоо, жумшак пилинг жана муз ролиги.',
    durationMin: 30,
    priceKgs: 900,
  },
  {
    id: 'grey-blending',
    index: '08',
    category: 'care',
    categoryLabel: 'Кам көрүү',
    title: 'Табигый камуфляж (чач & сакал)',
    description:
      'Ак чачты кескин чек арасыз, табигый түскө жакын тондо жумшак жашыруу процедурасы.',
    durationMin: 30,
    priceKgs: 1000,
  },
];

export const BARBERS: BarberProfile[] = [
  {
    id: 'azamat',
    name: 'Азамат Касымов',
    role: 'Башкы уста · Арт-директор',
    experienceYears: 11,
    specialty: 'Классикалык кайчы кыркыруу жана бизнес-стиль',
    bio: 'Лондон менен Стамбулда квалификациясын жогорулаткан. Ар бир кардардын баш сөөгүнө жана чачтын табигый өсүү багытына карап узакка сакталуучу форма курат.',
    image: '/src/assets/images/barber_master_azamat_1796547595193.jpg',
    availableDays: 'Дүйшөмбү — Ишемби',
  },
  {
    id: 'daniyar',
    name: 'Данияр Бектуров',
    role: 'Улук барбер',
    experienceYears: 7,
    specialty: 'Так фейд, текстуралуу кроп жана сакал архитектурасы',
    bio: 'Заманбап геометриялык өткөөлдөрдүн жана таза сызыктардын чебери. Кыска мөөнөттө күнүмдүк калыпка тез келүүчү чач жасалгаларды иштеп чыгат.',
    image: '/src/assets/images/barber_master_daniyar_1796547595489.jpg',
    availableDays: 'Шейшемби — Жекшемби',
  },
  {
    id: 'temirlan',
    name: 'Темирлан Осмонов',
    role: 'Салттуу кыруу чебери',
    experienceYears: 14,
    specialty: 'Ысык сүлгү ритуалы жана узун чач формалары',
    bio: 'Устара менен иштөөнүн кылдат техникасын сактаган тажрыйбалуу уста. Анын сеанстары ызы-чуусуз, терең эс алуучу атмосферада өтөт.',
    image: '/src/assets/images/barber_master_temirlan_1796547596188.jpg',
    availableDays: 'Дүйшөмбү — Жума',
  },
];

export const APOTHECARY_ITEMS: ApothecaryItem[] = [
  {
    id: 'juniper-beard-oil',
    name: 'Тоо арчасы & Кедр — Сакал майы',
    volume: '50 мл',
    notes: 'Суук сыгылган жожоба, арган жана кыргыз тоолорунун табигый арча эфир майы.',
    priceKgs: 1650,
  },
  {
    id: 'basalt-matte-clay',
    name: 'Базальт глинасы — Матовый фиксация',
    volume: '100 г',
    notes: 'Жылтырабаган табигый көлөм, чачты оорлотпойт жана оңой жуулат.',
    priceKgs: 1450,
  },
  {
    id: 'sage-aftershave',
    name: 'Шалфей & Ментол — Кыруудан кийинки бальзам',
    volume: '75 мл',
    notes: 'Теринин кызаруусун дароо басуучу спиртсиз нымдандыруучу формула.',
    priceKgs: 1800,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Үч жылдан бери ар кандай салондордо чачымдын өсүү багытын туура кармай албай жүрчүмүн. Азамат биринчи сеанста эле эки жумадан кийин да формасын жоготпогон кыркыруу жасап берди.',
    author: 'Тимур Асаналиев',
    role: 'Архитектор, негиздөөчү',
    company: 'Chui Architectural Bureau',
  },
  {
    id: 't2',
    quote:
      'Маанилүү сүйлөшүүлөрдүн алдында Эркиндиктеги филиалга дайыма кайрылам. Арча буусу менен ысык сүлгү кыруу жана тынч музыка жумуш күнүнүн чыңалуусун толук чечет.',
    author: 'Бакытбек Сатыбалдиев',
    role: 'Башкаруучу өнөктөш',
    company: 'Ala-Too Capital Partners',
  },
];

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
