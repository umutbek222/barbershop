import { useI18n } from '../i18n';
import { INSTAGRAM_URL, SETTINGS, WHATSAPP_URL, telHref } from '../data/barbershop';

export function Footer() {
  const { p } = useI18n();
  const links = [
    { label: `MEN SPACE © ${new Date().getFullYear()}` },
    { label: p(SETTINGS, 'addressShort'), href: '#location' },
    { label: SETTINGS.phoneDisplay, href: telHref(SETTINGS.phone) },
    ...(WHATSAPP_URL ? [{ label: 'WhatsApp', href: WHATSAPP_URL }] : []),
    ...(INSTAGRAM_URL ? [{ label: 'Instagram', href: INSTAGRAM_URL }] : []),
  ];
  return (
    <footer className="bg-white py-8">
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
