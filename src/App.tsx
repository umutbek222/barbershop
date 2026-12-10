import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ApothecaryAndLocationSection } from './components/ApothecaryAndLocationSection';
import { BookingDrawer } from './components/BookingDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MastersAndCraftSection } from './components/MastersAndCraftSection';
import { ServicesSection } from './components/ServicesSection';
import { ApothecaryItem, BarberProfile, SERVICES, ServiceItem } from './data/barbershop';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [selectedBarberId, setSelectedBarberId] = useState<string>('any');
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);

  const handleSelectService = (service: ServiceItem) => {
    setSelectedServiceId(service.id);
    setBookingOpen(true);
  };

  const handleSelectBarber = (barber: BarberProfile) => {
    setSelectedBarberId(barber.id);
    setBookingOpen(true);
  };

  const handleToggleProductId = (id: string) => {
    setSelectedProductIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleProduct = (product: ApothecaryItem) => {
    handleToggleProductId(product.id);
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#0B0B0C] text-[#F4F1EA] flex flex-col">
      <Header
        onOpenBooking={() => setBookingOpen(true)}
        selectedProductCount={selectedProductIds.length}
      />

      <main className="flex-1">
        <HeroSection onOpenBooking={() => setBookingOpen(true)} />
        <ServicesSection onSelectService={handleSelectService} />
        <MastersAndCraftSection
          onSelectBarber={handleSelectBarber}
          onOpenBooking={() => setBookingOpen(true)}
        />
        <ApothecaryAndLocationSection
          selectedProductIds={selectedProductIds}
          onToggleProduct={handleToggleProduct}
          onOpenBooking={() => setBookingOpen(true)}
        />
      </main>

      <Footer />

      <BookingDrawer
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        selectedServiceId={selectedServiceId}
        onChangeServiceId={setSelectedServiceId}
        selectedBarberId={selectedBarberId}
        onChangeBarberId={setSelectedBarberId}
        selectedProductIds={selectedProductIds}
        onToggleProductId={handleToggleProductId}
      />
    </div>
    </MotionConfig>
  );
}
