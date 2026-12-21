import { useI18n } from '../i18n';
import { BrandBadge } from './BrandIcons';
import { INSTAGRAM_URL, SETTINGS, WHATSAPP_URL, telHref } from '../data/barbershop';

export function Footer() {
  const { p } = useI18n();
  const links = [
    { label: `MEN SPACE © ${new Date().getFullYear()}` },
    { label: p(SETTINGS, 'addressShort'), href: '#location' },
    { label: SETTINGS.phoneDisplay, href: telHref(SETTINGS.phone) },
  ];
  return (
    <footer className="bg-white py-8">
      {(WHATSAPP_URL || INSTAGRAM_URL) && (
        <div className="flex items-center justify-center gap-4 mb-5">
          {WHATSAPP_URL && (
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="transition-transform hover:scale-110">
              <BrandBadge brand="whatsapp" />
            </a>
          )}
          {INSTAGRAM_URL && (
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="transition-transform hover:scale-110">
              <BrandBadge brand="instagram" />
            </a>
          )}
        </div>
      )}
      <ul className="max-w-[1280px] mx-auto px-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] text-[#5C5E62]">
        {links.map((l) => (
          <li key={l.label}>
            {l.href ? (
              <a
                href={l.href}
                {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="hover:text-[#171A20] transition-colors"
              >
                {l.label}
              </a>
            ) : (
              l.label
            )}
          </li>
        ))}
      </ul>
    </footer>
  );
}
