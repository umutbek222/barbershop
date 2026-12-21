import { useEffect, useRef } from 'react';

// Карта на тайлах 2ГИС (сам 2gis.kg запрещает встраивание через iframe).
export function TwoGisMap({ lat, lon, label }: { lat: number; lon: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import('leaflet').Map | undefined;
    let cancelled = false;
    (async () => {
      const L = (await import('leaflet')).default;
      await import('leaflet/dist/leaflet.css');
      if (cancelled || !ref.current) return;
      map = L.map(ref.current, { scrollWheelZoom: false, attributionControl: true }).setView([lat, lon], 17);
      L.tileLayer('https://tile{s}.maps.2gis.com/tiles?x={x}&y={y}&z={z}&v=1', {
        subdomains: '0123',
        maxZoom: 18,
        attribution: '&copy; <a href="https://2gis.kg" target="_blank" rel="noopener">2ГИС</a>',
      }).addTo(map);
      const icon = L.divIcon({
        className: '',
        iconSize: [36, 46],
        iconAnchor: [18, 46],
        html: `<svg width="36" height="46" viewBox="0 0 36 46" xmlns="http://www.w3.org/2000/svg"><path d="M18 45s16-15.2 16-27A16 16 0 0 0 2 18c0 11.8 16 27 16 27z" fill="#0B0B0C" stroke="#F5F5F5" stroke-width="2"/><circle cx="18" cy="18" r="6" fill="#F5F5F5"/></svg>`,
      });
      L.marker([lat, lon], { icon, title: label }).addTo(map).bindTooltip(label, { direction: 'top', offset: [0, -44], permanent: true });
      const ro = new ResizeObserver(() => map?.invalidateSize());
      ro.observe(ref.current);
      map.once('unload', () => ro.disconnect());
    })();
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [lat, lon, label]);

  return <div ref={ref} className="w-full h-full" role="region" aria-label={`2ГИС картасы: ${label}`} />;
}
