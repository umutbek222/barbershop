import { setCurrencyLang } from './data/barbershop';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'ky' | 'ru' | 'en';
export const LANGS: { id: Lang; label: string; full: string }[] = [
  { id: 'ky', label: 'КЫР', full: 'Кыргызча' },
  { id: 'ru', label: 'РУС', full: 'Русский' },
  { id: 'en', label: 'ENG', full: 'English' },
];

const UI = {
  ky: {
    'nav.services': 'Кызматтар',
    'nav.masters': 'Усталар',
    'nav.about': 'Биз жөнүндө',
    'nav.location': 'Дарек',
    'nav.book': 'Жазылуу',
    'nav.menu': 'Меню',
    'nav.closeMenu': 'Менюну жабуу',
    'cta.bookOnline': 'Онлайн жазылуу',
    'cta.book': 'Жазылуу',
    'hero.title': 'Эркектер барбершобу',
    'hero.city': 'Бишкек',
    'hero.services': 'кызмат',
    'hero.from': 'баштап',
    'hero.priceLabel': 'баштап',
    'hero.online': 'Онлайн',
    'hero.viaWhatsapp': 'WhatsApp аркылуу жазылуу',
    'hero.servicesBtn': 'Кызматтар жана баалар',
    'services.all': 'Бардык кызматтар',
    'services.title': 'Кызматтар жана баалар',
    'services.subtitle': 'Кызматты тандап, ыңгайлуу убакытка онлайн жазылыңыз.',
    'services.choose': 'Тандоо',
    'services.tabs': 'Кызмат түрлөрү',
    'cat.all': 'Баары',
    'cat.haircut': 'Чач кыркуу',
    'cat.beard': 'Сакал',
    'cat.ritual': 'Комплекстер',
    'cat.care': 'Кам көрүү',
    'dur.min': 'мүн',
    'dur.hour': 'саат',
    'masters.title': 'Усталар',
    'masters.subtitle': 'Устаңызды тандап, ага түз жазылыңыз.',
    'masters.years': 'жыл тажрыйба',
    'masters.book': 'Устага жазылуу',
    'about.title': 'Биз жөнүндө',
    'info.contacts': 'Байланыш',
    'info.about': 'Компания жөнүндө',
    'info.location': 'Жайгашкан жери',
    'info.book': 'Онлайн жазылуу',
    'info.copy': 'Даректи көчүрүү',
    'info.copied': 'Көчүрүлдү',
    'about.subtitle':
      'MEN SPACE — Бишкектеги эркектер барбершобу. Таза контур, так сызыктар жана үйдө оңой жасалгалануучу чач.',
    'about.f1.title': 'Жеке мамиле',
    'about.f1.text': 'Устат каалооңузду угуп, чачыңызга жана бетиңизге ылайык форманы сунуштайт.',
    'about.f2.title': 'Таза шаймандар',
    'about.f2.text': 'Ар бир кардардан кийин шаймандар тазаланат жана дезинфекцияланат.',
    'about.f3.title': 'Кезексиз',
    'about.f3.text': 'Алдын ала онлайн жазылуу — келгенде күтпөйсүз.',
    'products.panelTitle': 'Үйдө кам көрүү',
    'products.panelSubtitle': 'Сакал жана чач үчүн каражаттар',
    'products.see': 'Каражаттарды көрүү',
    'products.title': 'Каражаттар',
    'products.subtitle': 'Керектүүсүн белгилеңиз — администратор сиз келгенде даярдап коёт.',
    'products.add': 'Кошуу',
    'products.added': 'Кошулду',
    'products.selected': 'Тандалды',
    'products.continue': 'Жазылууну улантуу',
    'loc.subtitle': 'Бишкек · бизди картадан оңой табасыз',
    'loc.address': 'Дарек',
    'loc.phone': 'Телефон',
    'loc.hours': 'Иш убактысы',
    'loc.payment': 'Төлөм',
    'loc.copy': 'Даректи көчүрүү',
    'loc.copied': 'Дарек көчүрүлдү',
    'map.google': 'Google Карта',
    'map.2gis': '2ГИС',
    'map.open': 'Ачуу',
    'map.openFull': 'картасын ачуу',
    'book.title': 'Сеанска жазылуу',
    'book.ready': 'Арызыңыз даяр',
    'book.close': 'Жабуу',
    'book.lastStep': 'Акыркы кадам: арызды WhatsApp аркылуу жөнөтүңүз',
    'book.callUs': 'Жазылуу үчүн бизге чалыңыз',
    'book.adminConfirms': 'Администратор убакытты текшерип, WhatsApp аркылуу ырастайт.',
    'book.sendWhatsapp': 'WhatsApp аркылуу жөнөтүү',
    'book.call': 'Чалуу',
    'book.service': 'Кызмат',
    'book.master': 'Уста',
    'book.dateTime': 'Күнү жана убактысы',
    'book.client': 'Конок',
    'book.products': 'Каражаттар',
    'book.total': 'Жалпы сумма',
    'book.addressLabel': 'Дарек',
    'book.again': 'Дагы жазылуу',
    'book.done': 'Бүттү',
    'book.step1': '1. Кызматты тандаңыз',
    'book.step2': '2. Устаны тандаңыз',
    'book.anyMaster': 'Каалаган уста',
    'book.firstFree': 'Биринчи бошогон уста',
    'book.step3': '3. Күндү белгилеңиз',
    'book.step4': '4. Бош убакыттар',
    'book.noSlots': 'Бул күнү бош убакыт жок. Башка күндү же устаны тандаңыз.',
    'book.addedProducts': 'Жазылууга кошулган каражаттар:',
    'book.remove': 'өчүрүү',
    'book.name': 'Аты-жөнүңүз',
    'book.namePh': 'Мисалы: Нурлан',
    'book.phone': 'Телефон номери',
    'book.estimate': 'Болжолдуу баа',
    'book.confirm': 'Ырастоо',
    'book.errName': 'Сураныч, аты-жөнүңүздү толук жазыңыз.',
    'book.errPhone': 'Байланыш номерин туура форматта киргизиңиз (+996 XXX XXX XXX).',
    'book.today': 'Бүгүн',
    'book.tomorrow': 'Эртең',
    'msg.hello': 'Саламатсызбы! Сайт аркылуу жазылуу:',
    'msg.name': 'Аты-жөнү',
    'msg.phone': 'Телефон',
    'book.pickMaster': 'Устаны тандоо',
    'book.pickDate': 'Күнүн жана убактысын тандоо',
    'book.pickServices': 'Кызматтарды тандоо',
    'book.nearest': 'Жакынкы бош убакыт',
    'book.noFreeSoon': 'Жакынкы күндөрү бош убакыт жок',
    'book.dayFull': 'Бул күнү бош убакыт жок',
    'book.nearestDate': 'Жакынкы бош күн:',
    'book.goNearest': 'Жакынкы күнгө өтүү',
    'book.more': 'дагы',
    'book.less': 'жыйноо',
    'book.continue': 'Улантуу',
    'book.submit': 'Жазылуу',
    'book.contacts': 'Сиздин маалыматтар',
    'book.chooseAll': 'Устаны, күндү жана кызматты тандаңыз',
    'book.back': 'Артка',
    'book.anyTime': 'Кайсы убакыт болбосун',
  },
  ru: {
    'nav.services': 'Услуги',
    'nav.masters': 'Мастера',
    'nav.about': 'О нас',
    'nav.location': 'Адрес',
    'nav.book': 'Записаться',
    'nav.menu': 'Меню',
    'nav.closeMenu': 'Закрыть меню',
    'cta.bookOnline': 'Онлайн-запись',
    'cta.book': 'Записаться',
    'hero.title': 'Мужской барбершоп',
    'hero.city': 'Бишкек',
    'hero.services': 'услуг',
    'hero.from': 'от',
    'hero.priceLabel': 'стоимость от',
    'hero.online': 'Онлайн',
    'hero.viaWhatsapp': 'запись через WhatsApp',
    'hero.servicesBtn': 'Услуги и цены',
    'services.all': 'Все услуги',
    'services.title': 'Услуги и цены',
    'services.subtitle': 'Выберите услугу и запишитесь онлайн на удобное время.',
    'services.choose': 'Выбрать',
    'services.tabs': 'Категории услуг',
    'cat.all': 'Все',
    'cat.haircut': 'Стрижки',
    'cat.beard': 'Борода',
    'cat.ritual': 'Комплексы',
    'cat.care': 'Уход',
    'dur.min': 'мин',
    'dur.hour': 'ч',
    'masters.title': 'Мастера',
    'masters.subtitle': 'Выберите мастера и запишитесь к нему напрямую.',
    'masters.years': 'лет опыта',
    'masters.book': 'Записаться к мастеру',
    'about.title': 'О нас',
    'info.contacts': 'Контакты',
    'info.about': 'О компании',
    'info.location': 'Расположение',
    'info.book': 'Онлайн-запись',
    'info.copy': 'Скопировать адрес',
    'info.copied': 'Скопировано',
    'about.subtitle':
      'MEN SPACE — мужской барбершоп в Бишкеке. Чёткий контур, аккуратные линии и стрижка, которую легко уложить дома.',
    'about.f1.title': 'Индивидуальный подход',
    'about.f1.text': 'Мастер выслушает пожелания и подберёт форму под ваш тип волос и лица.',
    'about.f2.title': 'Чистые инструменты',
    'about.f2.text': 'После каждого клиента инструменты очищаются и дезинфицируются.',
    'about.f3.title': 'Без очереди',
    'about.f3.text': 'Запишитесь онлайн заранее — и не ждите на месте.',
    'products.panelTitle': 'Уход дома',
    'products.panelSubtitle': 'Средства для бороды и волос',
    'products.see': 'Смотреть средства',
    'products.title': 'Средства',
    'products.subtitle': 'Отметьте нужное — администратор подготовит к вашему приходу.',
    'products.add': 'Добавить',
    'products.added': 'Добавлено',
    'products.selected': 'Выбрано',
    'products.continue': 'Продолжить запись',
    'loc.subtitle': 'Бишкек · нас легко найти на карте',
    'loc.address': 'Адрес',
    'loc.phone': 'Телефон',
    'loc.hours': 'Режим работы',
    'loc.payment': 'Оплата',
    'loc.copy': 'Скопировать адрес',
    'loc.copied': 'Адрес скопирован',
    'map.google': 'Google Карты',
    'map.2gis': '2ГИС',
    'map.open': 'Открыть',
    'map.openFull': '— открыть карту',
    'book.title': 'Запись на сеанс',
    'book.ready': 'Заявка готова',
    'book.close': 'Закрыть',
    'book.lastStep': 'Последний шаг: отправьте заявку в WhatsApp',
    'book.callUs': 'Для записи позвоните нам',
    'book.adminConfirms': 'Администратор проверит время и подтвердит в WhatsApp.',
    'book.sendWhatsapp': 'Отправить в WhatsApp',
    'book.call': 'Позвонить',
    'book.service': 'Услуга',
    'book.master': 'Мастер',
    'book.dateTime': 'Дата и время',
    'book.client': 'Клиент',
    'book.products': 'Средства',
    'book.total': 'Итого',
    'book.addressLabel': 'Адрес',
    'book.again': 'Записаться ещё',
    'book.done': 'Готово',
    'book.step1': '1. Выберите услугу',
    'book.step2': '2. Выберите мастера',
    'book.anyMaster': 'Любой мастер',
    'book.firstFree': 'Первый свободный мастер',
    'book.step3': '3. Выберите день',
    'book.step4': '4. Свободное время',
    'book.noSlots': 'На этот день свободного времени нет. Выберите другой день или мастера.',
    'book.addedProducts': 'Добавленные средства:',
    'book.remove': 'убрать',
    'book.name': 'Ваше имя',
    'book.namePh': 'Например: Нурлан',
    'book.phone': 'Номер телефона',
    'book.estimate': 'Примерная стоимость',
    'book.confirm': 'Подтвердить',
    'book.errName': 'Пожалуйста, укажите имя полностью.',
    'book.errPhone': 'Введите номер в формате +996 XXX XXX XXX.',
    'book.today': 'Сегодня',
    'book.tomorrow': 'Завтра',
    'msg.hello': 'Здравствуйте! Запись с сайта:',
    'msg.name': 'Имя',
    'msg.phone': 'Телефон',
    'book.pickMaster': 'Выбрать специалиста',
    'book.pickDate': 'Выбрать дату и время',
    'book.pickServices': 'Выбрать услуги',
    'book.nearest': 'Ближайшее время для записи',
    'book.noFreeSoon': 'Нет свободного времени в ближайшие дни',
    'book.dayFull': 'В этот день нет свободного времени',
    'book.nearestDate': 'Ближайшая доступная дата:',
    'book.goNearest': 'Перейти к ближайшей дате',
    'book.more': 'ещё',
    'book.less': 'свернуть',
    'book.continue': 'Продолжить',
    'book.submit': 'Записаться',
    'book.contacts': 'Ваши данные',
    'book.chooseAll': 'Выберите специалиста, дату и услугу',
    'book.back': 'Назад',
    'book.anyTime': 'Любое время',
  },
  en: {
    'nav.services': 'Services',
    'nav.masters': 'Barbers',
    'nav.about': 'About',
    'nav.location': 'Location',
    'nav.book': 'Book',
    'nav.menu': 'Menu',
    'nav.closeMenu': 'Close menu',
    'cta.bookOnline': 'Book online',
    'cta.book': 'Book',
    'hero.title': "Men's barbershop",
    'hero.city': 'Bishkek',
    'hero.services': 'services',
    'hero.from': 'from',
    'hero.priceLabel': 'prices from',
    'hero.online': 'Online',
    'hero.viaWhatsapp': 'booking via WhatsApp',
    'hero.servicesBtn': 'Services & prices',
    'services.all': 'All services',
    'services.title': 'Services & prices',
    'services.subtitle': 'Choose a service and book online at a time that suits you.',
    'services.choose': 'Choose',
    'services.tabs': 'Service categories',
    'cat.all': 'All',
    'cat.haircut': 'Haircuts',
    'cat.beard': 'Beard',
    'cat.ritual': 'Combos',
    'cat.care': 'Care',
    'dur.min': 'min',
    'dur.hour': 'h',
    'masters.title': 'Barbers',
    'masters.subtitle': 'Pick your barber and book with them directly.',
    'masters.years': 'years of experience',
    'masters.book': 'Book this barber',
    'about.title': 'About us',
    'info.contacts': 'Contacts',
    'info.about': 'About',
    'info.location': 'Location',
    'info.book': 'Book online',
    'info.copy': 'Copy address',
    'info.copied': 'Copied',
    'about.subtitle':
      'MEN SPACE is a men’s barbershop in Bishkek. Clean outlines, sharp lines and a cut that is easy to style at home.',
    'about.f1.title': 'Personal approach',
    'about.f1.text': 'Your barber listens and suggests a shape that suits your hair and face.',
    'about.f2.title': 'Clean tools',
    'about.f2.text': 'Tools are cleaned and disinfected after every client.',
    'about.f3.title': 'No waiting',
    'about.f3.text': 'Book online in advance and skip the queue.',
    'products.panelTitle': 'Care at home',
    'products.panelSubtitle': 'Beard and hair products',
    'products.see': 'See products',
    'products.title': 'Products',
    'products.subtitle': 'Mark what you need — we will have it ready when you arrive.',
    'products.add': 'Add',
    'products.added': 'Added',
    'products.selected': 'Selected',
    'products.continue': 'Continue booking',
    'loc.subtitle': 'Bishkek · easy to find on the map',
    'loc.address': 'Address',
    'loc.phone': 'Phone',
    'loc.hours': 'Opening hours',
    'loc.payment': 'Payment',
    'loc.copy': 'Copy address',
    'loc.copied': 'Address copied',
    'map.google': 'Google Maps',
    'map.2gis': '2GIS',
    'map.open': 'Open',
    'map.openFull': '— open map',
    'book.title': 'Book an appointment',
    'book.ready': 'Your request is ready',
    'book.close': 'Close',
    'book.lastStep': 'Last step: send your request via WhatsApp',
    'book.callUs': 'Call us to book',
    'book.adminConfirms': 'Our administrator will check the time and confirm in WhatsApp.',
    'book.sendWhatsapp': 'Send via WhatsApp',
    'book.call': 'Call',
    'book.service': 'Service',
    'book.master': 'Barber',
    'book.dateTime': 'Date and time',
    'book.client': 'Client',
    'book.products': 'Products',
    'book.total': 'Total',
    'book.addressLabel': 'Address',
    'book.again': 'Book again',
    'book.done': 'Done',
    'book.step1': '1. Choose a service',
    'book.step2': '2. Choose a barber',
    'book.anyMaster': 'Any barber',
    'book.firstFree': 'First available barber',
    'book.step3': '3. Pick a day',
    'book.step4': '4. Available times',
    'book.noSlots': 'No free times on this day. Please choose another day or barber.',
    'book.addedProducts': 'Products added:',
    'book.remove': 'remove',
    'book.name': 'Your name',
    'book.namePh': 'e.g. Nurlan',
    'book.phone': 'Phone number',
    'book.estimate': 'Estimated price',
    'book.confirm': 'Confirm',
    'book.errName': 'Please enter your full name.',
    'book.errPhone': 'Please enter the number as +996 XXX XXX XXX.',
    'book.today': 'Today',
    'book.tomorrow': 'Tomorrow',
    'msg.hello': 'Hello! Booking from the website:',
    'msg.name': 'Name',
    'msg.phone': 'Phone',
    'book.pickMaster': 'Choose a barber',
    'book.pickDate': 'Choose date and time',
    'book.pickServices': 'Choose services',
    'book.nearest': 'Next available',
    'book.noFreeSoon': 'No free time in the coming days',
    'book.dayFull': 'No free time on this day',
    'book.nearestDate': 'Nearest available date:',
    'book.goNearest': 'Go to nearest date',
    'book.more': 'more',
    'book.less': 'less',
    'book.continue': 'Continue',
    'book.submit': 'Book now',
    'book.contacts': 'Your details',
    'book.chooseAll': 'Choose a barber, date and service',
    'book.back': 'Back',
    'book.anyTime': 'Any time',
  },
} as const;

export type UIKey = keyof typeof UI.ky;

const WEEKDAYS: Record<Lang, string[]> = {
  ky: ['Жек', 'Дүй', 'Шей', 'Шар', 'Бей', 'Жум', 'Ише'],
  ru: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
};
const MONTHS: Record<Lang, string[]> = {
  ky: ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
  ru: ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

const MONTHS_FULL: Record<Lang, string[]> = {
  ky: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
  ru: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

/** Текст из админки: поле `title`, `title_ru`, `title_en`. Если перевода нет — кыргызский. */
export function pick<T extends object>(obj: T, field: string, lang: Lang): string {
  const o = obj as Record<string, unknown>;
  if (lang !== 'ky') {
    const v = o[`${field}_${lang}`];
    if (typeof v === 'string' && v.trim()) return v;
  }
  const base = o[field];
  return base == null ? '' : String(base);
}

function detectLang(): Lang {
  try {
    const url = new URLSearchParams(window.location.search).get('lang');
    if (url === 'ky' || url === 'ru' || url === 'en') return url;
    const saved = localStorage.getItem('site-lang');
    if (saved === 'ky' || saved === 'ru' || saved === 'en') return saved;
  } catch {
    /* ignore */
  }
  return 'ru';
}

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: UIKey) => string;
  p: <T extends object>(obj: T, field: string) => string;
  weekday: (d: Date) => string;
  dayLabel: (d: Date) => string;
  duration: (min: number) => string;
  monthName: (d: Date) => string;
  weekHeaders: string[];
};

const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang);
  setCurrencyLang(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang: (l: Lang) => {
        setLangState(l);
        try {
          localStorage.setItem('site-lang', l); // запоминаем только выбор клиента
        } catch {
          /* ignore */
        }
      },
      t: (key) => UI[lang][key] ?? UI.ky[key],
      p: (obj, field) => pick(obj, field, lang),
      weekday: (d) => WEEKDAYS[lang][d.getDay()],
      dayLabel: (d) => (lang === 'en' ? `${MONTHS.en[d.getMonth()]} ${d.getDate()}` : `${d.getDate()} ${MONTHS[lang][d.getMonth()]}`),
      monthName: (d) => MONTHS_FULL[lang][d.getMonth()],
      weekHeaders: [1, 2, 3, 4, 5, 6, 0].map((i) => WEEKDAYS[lang][i]),
      duration: (min) => {
        const h = UI[lang]['dur.hour'];
        const m = UI[lang]['dur.min'];
        if (min >= 60 && min % 60 === 0) return `${min / 60} ${h}`;
        if (min > 60) return `${Math.floor(min / 60)} ${h} ${min % 60} ${m}`;
        return `${min} ${m}`;
      },
    }),
    [lang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): Ctx {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n outside I18nProvider');
  return ctx;
}

export function LangSwitcher({ tone = 'dark', className = '' }: { tone?: 'light' | 'dark'; className?: string }) {
  const { lang, setLang } = useI18n();
  return (
    <div role="group" aria-label="Language" className={`inline-flex items-center gap-0.5 ${className}`}>
      {LANGS.map((l) => {
        const active = l.id === lang;
        const base = tone === 'light' ? 'text-white' : 'text-[#171A20]';
        const activeCls = tone === 'light' ? 'bg-white/20' : 'bg-[#171A20]/8';
        return (
          <button
            key={l.id}
            type="button"
            lang={l.id}
            title={l.full}
            aria-pressed={active}
            onClick={() => setLang(l.id)}
            className={`px-1 min-[360px]:px-1.5 sm:px-2 py-1.5 rounded-[4px] text-[12px] font-medium tracking-wide transition-colors cursor-pointer ${base} ${
              active ? activeCls : 'opacity-60 hover:opacity-100'
            }`}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}
