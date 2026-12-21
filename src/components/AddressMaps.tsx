import type React from 'react';
import { ExternalLink } from 'lucide-react';
import { SETTINGS } from '../data/barbershop';
import { TwoGisMap } from './TwoGisMap';

const query = SETTINGS.addressFull || SETTINGS.addressShort;
const hasCoords = Number.isFinite(SETTINGS.mapLat) && Number.isFinite(SETTINGS.mapLon);

const googleEmbed = hasCoords
  ? `https://maps.google.com/maps?q=${SETTINGS.mapLat},${SETTINGS.mapLon}&z=17&hl=ru&output=embed`
  : `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=17&hl=ru&output=embed`;
const googleLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  hasCoords ? `${SETTINGS.mapLat},${SETTINGS.mapLon}` : query,
)}`;

const twoGisLink = SETTINGS.twoGisFirmId
  ? `https://2gis.kg/bishkek/firm/${SETTINGS.twoGisFirmId}`
  : hasCoords
    ? `https://2gis.kg/bishkek/geo/${SETTINGS.mapLon}%2C${SETTINGS.mapLat}?m=${SETTINGS.mapLon}%2C${SETTINGS.mapLat}%2F17`
    : `https://2gis.kg/bishkek/search/${encodeURIComponent(query)}`;

function MapCard({ title, src, href, children }: { title: string; src?: string; href: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-[8px] overflow-hidden bg-white">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#171A20]/10">
        <span className="text-[15px] font-medium text-[#171A20]">{title}</span>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[13px] text-[#5C5E62] hover:text-[#171A20] transition-colors"
        >
          Ачуу <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
      {src ? (
        <iframe
          title={`${title}: ${query}`}
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block w-full h-[320px] sm:h-[380px] border-0 bg-[#E9E9E9]"
          allowFullScreen
        />
      ) : children ? (
        <div className="h-[320px] sm:h-[380px] bg-[#E9E9E9]">{children}</div>
      ) : (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[320px] sm:h-[380px] items-center justify-center text-[14px] text-[#5C5E62] hover:text-[#171A20]"
        >
          {title} картасын ачуу
        </a>
      )}
    </div>
  );
}

export function AddressMaps() {
  return (
    <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
      <MapCard title="Google Карта" src={googleEmbed} href={googleLink} />
      <MapCard title="2ГИС" href={twoGisLink}>
        {hasCoords && <TwoGisMap lat={SETTINGS.mapLat!} lon={SETTINGS.mapLon!} label="MEN SPACE" />}
      </MapCard>
    </div>
  );
}
