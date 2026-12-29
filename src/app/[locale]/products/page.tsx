import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { BASE_TYPES, ACTUATIONS, MATERIALS, BLUE_OCEAN_SKUS } from '@/data/valves';
import { buildSeoMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seo' });
  return buildSeoMetadata({
    locale,
    path: '/products',
    title: t('productsTitle'),
    description: t('productsDesc'),
  });
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'products.index' });
  const tb = await getTranslations({ locale, namespace: 'home.blueOcean' });
  const tc = await getTranslations({ locale, namespace: 'common' });

  return (
    <div className="min-h-screen pt-[72px]">
      <div
        className="py-16 border-b border-[var(--border)]"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(14,165,233,0.12) 0%, transparent 70%)',
        }}
      >
        <div className="container-grid">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
            {t('title1')}{' '}
            <span className="text-gradient-accent">{t('title2')}</span>
          </h1>
          <p className="text-[var(--text-secondary)] text-lg md:text-xl max-w-[640px]">
            {t('subtitle')}
          </p>
        </div>
      </div>

      <div className="container-grid py-14 space-y-16">
        {/* Featured Blue-Ocean H2 & CCUS Cryogenic SKUs */}
        <section>
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              {t('blueOceanTitle')}
            </h2>
            <Link
              href="/products/super-duplex-cryogenic-valve"
              className="text-xs font-semibold text-[var(--accent)] hover:underline"
            >
              {tb('cta')}
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {BLUE_OCEAN_SKUS.map((sku) => {
              const name = tb(`${sku.nameKey}Name`);
              const desc = tb(`${sku.nameKey}Desc`);
              return (
                <Link
                  key={sku.sku}
                  href={`/products/${sku.categorySlug}/${sku.attributeSlug}`}
                  className="card-cq group flex flex-col rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] overflow-hidden hover:border-[var(--accent)] transition-all"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-base)]">
                    <img
                      src={sku.image}
                      alt={`${name} (${sku.sku})`}
                      width={600}
                      height={450}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className="absolute top-3 start-3 px-2 py-0.5 rounded bg-black/75 font-mono text-xs text-[var(--accent)]"
                      dir="ltr"
                    >
                      {sku.sku}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors mb-2 text-base">
                      {name}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2 flex-1 mb-3">
                      {desc}
                    </p>
                    <span className="text-[11px] font-mono text-[var(--text-muted)]" dir="ltr">
                      {sku.sizeRange} · {sku.pressureClass}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Quick Parametric Filter Shortcuts */}
        <div className="flex flex-wrap gap-6 p-5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
          <div className="flex flex-col gap-2">
            <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-medium">
              {t('actuationLabel')}
            </span>
            <div className="flex flex-wrap gap-2">
              {ACTUATIONS.map((a) => (
                <Link
                  key={a.slug}
                  href={`/products/ball-valve/${a.slug}`}
                  className="px-3 py-1.5 text-xs rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--border-strong)] transition-all"
                >
                  {a.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-medium">
              {t('materialLabel')}
            </span>
            <div className="flex flex-wrap gap-2">
              {MATERIALS.slice(0, 5).map((m) => (
                <Link
                  key={m.slug}
                  href={`/products/super-duplex-cryogenic-valve/${m.slug}`}
                  className="px-3 py-1.5 text-xs rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--border-strong)] transition-all"
                >
                  {m.short}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* All 12 Product Families */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {BASE_TYPES.map((valve) => (
            <Link
              key={valve.slug}
              href={`/products/${valve.slug}`}
              className="card-cq group flex flex-col gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-raised)] transition-all"
            >
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-[var(--bg-raised)]">
                <img
                  src={valve.image}
                  alt={valve.alt}
                  width={600}
                  height={450}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors mb-1">
                    {valve.name}
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)] line-clamp-2">{valve.desc}</p>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-[var(--text-muted)] group-hover:text-[var(--accent)] flex-shrink-0 mt-0.5 transition-colors"
                  aria-hidden="true"
                />
              </div>
              <div className="flex items-center justify-between pt-2 mt-auto border-t border-[var(--border)] text-xs font-mono">
                <span className="text-[var(--accent)]">{valve.count}+ {tc('skuCount')}</span>
                <span className="text-[var(--text-muted)]" dir="ltr">{valve.code}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
