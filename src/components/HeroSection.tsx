import { BOOKING_WHATSAPP, SERVICES, SETTINGS, formatKgs } from '../data/barbershop';
import { Btn, Panel } from './ui';

const prices = SERVICES.map((s) => s.priceKgs).filter((n) => n > 0);
const minPrice = prices.length ? Math.min(...prices) : 0;

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <Panel
      image="src/assets/images/hero_barbershop_bishkek_1796547595081.jpg"
      alt="MEN SPACE барбершобунун залы"
      title="Эркектер барбершобу"
      subtitle={`${SETTINGS.addressShort} · Бишкек`}
      priority
      stats={[
        { value: `${SERVICES.length}`, label: 'кызмат' },
        { value: formatKgs(minPrice), label: 'баштап' },
        { value: SETTINGS.workHours.replace(/\s/g, ''), label: SETTINGS.workDays },
        ...(BOOKING_WHATSAPP ? [{ value: 'Онлайн', label: 'WhatsApp аркылуу жазылуу' }] : []),
      ]}
    >
      <Btn variant="dark" wide onClick={onOpenBooking}>
        Онлайн жазылуу
      </Btn>
      <Btn variant="light" wide href="#services">
        Кызматтар жана баалар
      </Btn>
    </Panel>
  );
}
