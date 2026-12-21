import { useState } from 'react';
import { BookingDrawer } from './components/BookingDrawer';
import LandingApp from './LandingApp';

// Короткий сайт, как страница записи Altegio: фото, MEN SPACE, адрес и 3 пункта записи.
// Прежняя длинная страница открывается по адресу ?full=1 (файл LandingApp.tsx).
export default function App() {
  const [barberId, setBarberId] = useState('any');
  const [serviceId, setServiceId] = useState('');

  if (new URLSearchParams(window.location.search).has('full')) return <LandingApp />;

  return (
    <BookingDrawer
      page
      isOpen
      onClose={() => window.scrollTo({ top: 0 })}
      selectedServiceId={serviceId}
      onChangeServiceId={setServiceId}
      selectedBarberId={barberId}
      onChangeBarberId={setBarberId}
      selectedProductIds={[]}
      onToggleProductId={() => {}}
    />
  );
}
