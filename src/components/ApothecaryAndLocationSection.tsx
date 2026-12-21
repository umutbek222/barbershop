import { useState } from 'react';
import { Check, Copy, Plus } from 'lucide-react';
import {
  APOTHECARY_ITEMS,
  ApothecaryItem,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  SETTINGS,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  formatKgs,
  telHref,
} from '../data/barbershop';
import { AddressMaps } from './AddressMaps';
import { BrandBadge } from './BrandIcons';
import { Btn, Panel, SectionTitle } from './ui';
import { useI18n } from '../i18n';

interface ApothecaryAndLocationSectionProps {
  selectedProductIds: string[];
  onToggleProduct: (product: ApothecaryItem) => void;
  onOpenBooking: () => void;
}

export function ApothecaryAndLocationSection({
  selectedProductIds,
  onToggleProduct,
  onOpenBooking,
}: ApothecaryAndLocationSectionProps) {
  const { t, p } = useI18n();
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(p(SETTINGS, 'addressFull'));
    } catch {
      /* ignore */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const contacts: { label: string; value: string; href?: string; note?: string; brand?: 'whatsapp' | 'instagram' }[] = [
    { label: t('loc.address'), value: p(SETTINGS, 'addressShort').replace(/\s+(\S{1,4})$/, '\u00A0$1'), note: p(SETTINGS, 'addressNote') },
    { label: t('loc.phone'), value: SETTINGS.phoneDisplay, href: telHref(SETTINGS.phone) },
    ...(WHATSAPP_URL ? [{ label: 'WhatsApp', value: WHATSAPP_DISPLAY, href: WHATSAPP_URL, brand: 'whatsapp' as const }] : []),
    ...(INSTAGRAM_URL ? [{ label: 'Instagram', value: `@${INSTAGRAM_HANDLE}`, href: INSTAGRAM_URL, brand: 'instagram' as const }] : []),
    { label: t('loc.hours'), value: SETTINGS.workHours, note: [p(SETTINGS, 'workDays'), p(SETTINGS, 'breakNote')].filter(Boolean).join('\n') },
    { label: t('loc.payment'), value: p(SETTINGS, 'payment') },
  ];

  return (
    <>
      {APOTHECARY_ITEMS.length > 0 && (
        <>
          <Panel
            image="src/assets/images/apothecary_grooming_bottles_1796547596615.jpg"
            alt="MEN SPACE"
            title={t('products.panelTitle')}
            subtitle={t('products.panelSubtitle')}
          >
            <Btn variant="dark" wide href="#products">
              {t('products.see')}
            </Btn>
            <Btn variant="light" wide onClick={onOpenBooking}>
              {t('cta.bookOnline')}
            </Btn>
          </Panel>

          <section id="products" className="bg-white py-20 sm:py-28 scroll-mt-14">
            <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
              <SectionTitle
                title={t('products.title')}
                subtitle={t('products.subtitle')}
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {APOTHECARY_ITEMS.map((item) => {
                  const selected = selectedProductIds.includes(item.id);
                  return (
                    <article key={item.id} className="bg-[#F4F4F4] rounded-[8px] p-6 flex flex-col gap-4">
                      <div className="flex-1">
                        <p className="text-[13px] text-[#5C5E62]">{p(item, 'volume')}</p>
                        <h3 className="mt-1 text-[20px] font-medium text-[#171A20]">{p(item, 'name')}</h3>
                        <p className="mt-2 text-[14px] leading-[1.55] text-[#5C5E62]">{p(item, 'notes')}</p>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[18px] font-medium text-[#171A20] tabular-nums">
                          {formatKgs(item.priceKgs)}
                        </span>
                        <Btn
                          variant={selected ? 'solid' : 'outline'}
                          className="min-h-[36px] px-4 text-[13px]"
                          onClick={() => onToggleProduct(item)}
                        >
                          {selected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                          {selected ? t('products.added') : t('products.add')}
                        </Btn>
                      </div>
                    </article>
                  );
                })}
              </div>
              {selectedProductIds.length > 0 && (
                <div className="mt-10 flex flex-col items-center gap-3">
                  <p className="text-[14px] text-[#5C5E62]">{t('products.selected')}: {selectedProductIds.length}</p>
                  <Btn variant="solid" wide onClick={onOpenBooking}>
                    {t('products.continue')}
                  </Btn>
                </div>
              )}
            </div>
          </section>
        </>
      )}

      <section id="location" className="bg-[#F4F4F4] py-20 sm:py-28 scroll-mt-14">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <SectionTitle title={p(SETTINGS, 'addressShort')} subtitle={t('loc.subtitle')} />

          <dl className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 max-w-[960px] mx-auto text-center">
            {contacts.map((c) => (
              <div key={c.label} className="min-w-0">
                <dt className="text-[13px] text-[#5C5E62] flex flex-col items-center gap-2">
                  {c.brand && (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" aria-label={c.label} className="transition-transform hover:scale-110">
                      <BrandBadge brand={c.brand} />
                    </a>
                  )}
                  {c.label}
                </dt>
                <dd className={`mt-1 font-medium text-[#171A20] break-words ${c.brand === 'instagram' ? 'text-[13px] tracking-[-0.01em] min-[400px]:text-[15px] sm:text-[18px] sm:tracking-normal' : 'text-[16px] sm:text-[18px]'}`}>
                  {c.href ? (
                    <a
                      href={c.href}
                      {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="underline decoration-[#171A20]/25 underline-offset-4 hover:decoration-[#171A20]"
                    >
                      {c.value}
                    </a>
                  ) : (
                    c.value
                  )}
                </dd>
                {c.note && <dd className="mt-0.5 text-[13px] text-[#5C5E62] whitespace-pre-line">{c.note}</dd>}
              </div>
            ))}
          </dl>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
            <Btn variant="solid" wide onClick={onOpenBooking}>
              {t('cta.bookOnline')}
            </Btn>
            <Btn variant="outline" wide onClick={copyAddress}>
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? t('loc.copied') : t('loc.copy')}
            </Btn>
          </div>

          <AddressMaps />
        </div>
      </section>
    </>
  );
}
