import { BOOKING_WHATSAPP, SERVICES, SETTINGS, formatKgs } from '../data/barbershop';
import { useI18n } from '../i18n';
import { Btn, Panel } from './ui';

const prices = SERVICES.map((s) => s.priceKgs).filter((n) => n > 0);
const minPrice = prices.length ? Math.min(...prices) : 0;

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const { t, p } = useI18n();
  return (
    <Panel
      image="src/assets/images/hero_barbershop_bishkek_1796547595081.jpg"
      alt="MEN SPACE"
      priority
      stats={[
        { value: `${SERVICES.length}`, label: t('hero.services') },
        { value: formatKgs(minPrice), label: t('hero.priceLabel') },
        { value: SETTINGS.workHours.replace(/\s/g, ''), label: p(SETTINGS, 'workDays') },
        ...(BOOKING_WHATSAPP ? [{ value: t('hero.online'), label: t('hero.viaWhatsapp') }] : []),
      ]}
    >
      <h1 className="sr-only">{`MEN SPACE — ${t('hero.title')}, ${p(SETTINGS, 'addressShort')}`}</h1>
      <Btn variant="dark" wide onClick={onOpenBooking}>
        {t('cta.bookOnline')}
      </Btn>
      <Btn variant="light" wide href="#services">
        {t('hero.servicesBtn')}
      </Btn>
    </Panel>
  );
}
