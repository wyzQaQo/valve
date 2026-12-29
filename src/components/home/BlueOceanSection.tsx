'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ArrowUpRight } from '@phosphor-icons/react';
import { BLUE_OCEAN_SKUS, SITE_CONTACT } from '@/data/valves';

export function BlueOceanSection() {
  const t = useTranslations('home.blueOcean');
  const tc = useTranslations('common');

  return (
    <section className="py-20 bg-[var(--bg-surface)] border-y border-[var(--border)]">
      <div className="container-grid">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <span className="badge-industrial mb-4">{t('badge')}</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
              {t('title1')}{' '}
              <span className="text-gradient-accent">{t('title2')}</span>
            </h2>
            <p className="text-[var(--text-secondary)] text-base md:text-lg leading-relaxed">
              {t('subtitle')}
            </p>
          </div>
          <Link
            href="/products/super-duplex-cryogenic-valve"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold hover:bg-[#0284c7] transition-colors shrink-0 w-fit"
          >
            {t('cta')} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLUE_OCEAN_SKUS.map((sku) => {
            const skuName = t(`${sku.nameKey}Name`);
            const skuDesc = t(`${sku.nameKey}Desc`);
            return (
              <article
                key={sku.sku}
                className="card-cq flex flex-col rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-raised)]/80 overflow-hidden hover:border-[var(--accent)] transition-colors"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-base)]">
                  <img
                    src={sku.image}
                    alt={`${skuName} (${sku.sku})`}
                    width={640}
                    height={480}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="eager"
                  />
                  <span
                    className="absolute top-3 start-3 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur font-mono text-xs font-semibold text-[var(--accent)] border border-[var(--border-strong)]"
                    dir="ltr"
                  >
                    {sku.sku}
                  </span>
                </div>

                <div className="flex flex-col flex-1 p-5">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {sku.standards.map((std) => (
                      <span
                        key={std}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-[var(--text-secondary)] border border-[var(--border)]"
                        dir="ltr"
                      >
                        {std}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2 leading-snug">
                    {skuName}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-4 flex-1">
                    {skuDesc}
                  </p>

                  <div
                    className="rounded-lg bg-[var(--bg-base)]/80 border border-[var(--border)] p-3 font-mono text-[11px] text-[var(--text-secondary)] space-y-1 mb-4"
                    dir="ltr"
                  >
                    <div className="text-[var(--text-primary)]">{sku.sizeRange} · {sku.pressureClass}</div>
                    <div>{sku.tempRange}</div>
                    <div className="text-[var(--accent)]">{sku.material}</div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
                    <Link
                      href={`/products/${sku.categorySlug}/${sku.attributeSlug}`}
                      className="text-xs font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1"
                    >
                      {t('skuCta')} <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                    <a
                      href={`mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(`RFQ: ${sku.sku} - ${skuName}`)}`}
                      className="px-3 py-1.5 rounded-lg border border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--accent)]/15 transition-colors"
                    >
                      {tc('requestQuote')}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
