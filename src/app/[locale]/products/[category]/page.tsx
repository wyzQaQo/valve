import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import {
  ArrowUpRight,
  DownloadSimple,
  ChatTeardropText,
  Envelope,
  WhatsappLogo,
} from '@phosphor-icons/react/dist/ssr';
import {
  BASE_TYPES,
  ACTUATIONS,
  MATERIALS,
  PRESSURES,
  INDUSTRIES,
  BLUE_OCEAN_SKUS,
  SITE_CONTACT,
} from '@/data/valves';
import { buildSeoMetadata } from '@/lib/seo';

interface PageProps {
  params: Promise<{ locale: string; category: string }>;
}

export async function generateStaticParams() {
  return BASE_TYPES.map((v) => ({ category: v.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, category } = await params;
  const valve = BASE_TYPES.find((v) => v.slug === category);
  if (!valve) return {};

  return buildSeoMetadata({
    locale,
    path: `/products/${valve.slug}`,
    title: `${valve.name} Specifications & Supply`,
    description: `${valve.desc} Available in ASME Class 150 to 2500, F53/F55 Super Duplex, 316L, and WCB with EN 10204 3.1 MTC.`,
    image: valve.image,
  });
}

export default async function CategoryPage({ params }: PageProps) {
  const { locale, category } = await params;
  setRequestLocale(locale);

  const valve = BASE_TYPES.find((v) => v.slug === category);
  if (!valve) notFound();

  const t = await getTranslations({ locale, namespace: 'products.detail' });
  const tb = await getTranslations({ locale, namespace: 'home.blueOcean' });
  const tc = await getTranslations({ locale, namespace: 'common' });

  const relatedValves = BASE_TYPES.filter((v) => v.slug !== category).slice(0, 5);
  const isBlueOcean = valve.slug === 'super-duplex-cryogenic-valve';

  return (
    <div className="min-h-screen pt-[72px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: valve.name,
            description: valve.desc,
            image: [`${SITE_CONTACT.url}${valve.image}`],
            brand: { '@type': 'Brand', name: SITE_CONTACT.brand },
            manufacturer: {
              '@type': 'Organization',
              name: SITE_CONTACT.brand,
              url: SITE_CONTACT.url,
            },
            category: 'Industrial Valves',
          }),
        }}
      />

      {/* Breadcrumb */}
      <div className="border-b border-[var(--border)] py-3">
        <div className="container-grid">
          <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <Link href="/" className="hover:text-[var(--text-primary)] transition-colors">
              {tc('home')}
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[var(--text-primary)] transition-colors">
              {tc('products')}
            </Link>
            <span>/</span>
            <span className="text-[var(--text-primary)]">{valve.name}</span>
          </div>
        </div>
      </div>

      <div className="container-grid py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            {/* Hero Photo */}
            <div className="relative w-full aspect-[4/3] max-w-2xl rounded-2xl overflow-hidden mb-8 border border-[var(--border-strong)] bg-[var(--bg-surface)]">
              <img
                src={valve.image}
                alt={valve.alt}
                width={1060}
                height={530}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/95 via-[var(--bg-base)]/40 to-transparent" />
              <div className="absolute bottom-6 inset-x-6">
                <span className="badge-industrial" dir="ltr">{valve.code}</span>
                <h1 className="text-3xl md:text-4xl font-bold text-white mt-2">{valve.name}</h1>
              </div>
            </div>

            {/* Overview */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
                {t('overview')}
              </h2>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
                {valve.desc}
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {t('description', { name: valve.name })}
              </p>
            </div>

            {/* Blue-ocean SKU cards on the cryogenic H2/CCUS category page */}
            {isBlueOcean && (
              <div className="mb-10 space-y-4">
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  {tb('badge')}
                </h2>
                <div className="grid gap-4">
                  {BLUE_OCEAN_SKUS.map((sku) => {
                    const name = tb(`${sku.nameKey}Name`);
                    const desc = tb(`${sku.nameKey}Desc`);
                    return (
                      <div
                        key={sku.sku}
                        className="card-cq grid sm:grid-cols-[200px_1fr] gap-5 p-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]"
                      >
                        <div className="rounded-lg overflow-hidden bg-[var(--bg-base)] aspect-[4/3]">
                          <img
                            src={sku.image}
                            alt={`${name} (${sku.sku})`}
                            width={500}
                            height={375}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <div className="flex flex-col justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1.5">
                              <span className="font-mono text-xs font-bold text-[var(--accent)]" dir="ltr">
                                {sku.sku}
                              </span>
                              {sku.standards.map((s) => (
                                <span
                                  key={s}
                                  className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-[var(--text-secondary)] border border-[var(--border)]"
                                  dir="ltr"
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                            <h3 className="font-bold text-[var(--text-primary)] mb-1">{name}</h3>
                            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                              {desc}
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)] text-xs font-mono">
                            <span className="text-[var(--text-muted)]" dir="ltr">
                              {sku.sizeRange} · {sku.pressureClass}
                            </span>
                            <Link
                              href={`/products/${sku.categorySlug}/${sku.attributeSlug}`}
                              className="text-[var(--accent)] font-semibold hover:underline"
                            >
                              {tb('skuCta')}
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Actuation variants */}
            <div className="mb-10">
              <h2 className="text-xl font-bold text-[var(--text-primary)] mb-5">
                {t('configurations')}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {ACTUATIONS.map((act) => (
                  <Link
                    key={act.slug}
                    href={`/products/${valve.slug}/${act.slug}`}
                    className="group flex flex-col gap-1.5 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-raised)] transition-all"
                  >
                    <span className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {act.name}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">{act.label}</span>
                    <ArrowUpRight size={14} className="text-[var(--text-muted)] group-hover:text-[var(--accent)] mt-auto" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Materials table */}
            <div className="cv-auto mb-10">
              <h2 className="text-xl font-bold text-[var(--text-primary)] mb-5">
                {t('materialOptions')}
              </h2>
              <div className="rounded-xl border border-[var(--border)] overflow-x-auto">
                <table className="w-full text-sm text-start">
                  <thead>
                    <tr className="border-b border-[var(--border)] bg-[var(--bg-raised)]">
                      <th className="text-start px-4 py-3 text-[var(--text-secondary)] font-medium">
                        {t('materialCol')}
                      </th>
                      <th className="text-start px-4 py-3 text-[var(--text-secondary)] font-medium">
                        {t('gradeCol')}
                      </th>
                      <th className="text-start px-4 py-3 text-[var(--text-secondary)] font-medium">
                        {t('serviceCol')}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {MATERIALS.map((mat, i) => (
                      <tr
                        key={mat.slug}
                        className={`border-b border-[var(--border)] last:border-0 ${i % 2 === 0 ? '' : 'bg-[var(--bg-surface)]/50'}`}
                      >
                        <td className="px-4 py-3 text-[var(--text-primary)] font-medium">{mat.short}</td>
                        <td className="px-4 py-3 text-[var(--text-secondary)]">{mat.name}</td>
                        <td className="px-4 py-3 text-[var(--text-muted)] text-xs">
                          {mat.slug === 'super-duplex-f53'
                            ? 'Offshore CCUS CO2, Sour Gas, High-Chloride Brine (-50°C to +250°C)'
                            : mat.slug === '316l'
                            ? 'Cryogenic LNG/LH2 (-196°C), Hydrogen, Chemical, Sanitary'
                            : mat.slug === 'duplex'
                            ? 'Seawater, Desalination, Marine Pipelines'
                            : mat.slug === 'wcb'
                            ? 'Refinery, Oil & Gas, General Process Steam'
                            : 'Corrosive Process & High-Temperature Duty'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pressure ratings */}
            <div className="cv-auto mb-10">
              <h2 className="text-xl font-bold text-[var(--text-primary)] mb-5">
                {t('pressureRatings')}
              </h2>
              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {PRESSURES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/products/${valve.slug}/${p.slug}`}
                    className="group flex flex-col items-center gap-1 p-3 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-center transition-all"
                  >
                    <span className="text-sm font-bold text-[var(--accent)] font-mono" dir="ltr">
                      {p.name}
                    </span>
                    <span className="text-[10px] text-[var(--text-muted)]" dir="ltr">
                      {p.bar} bar
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Native <details> FAQ */}
            <div className="cv-auto mb-10">
              <h2 className="text-xl font-bold text-[var(--text-primary)] mb-5">
                {t('faqTitle')}
              </h2>
              <div className="space-y-3">
                {[
                  { q: t('faq1Q'), a: t('faq1A') },
                  { q: t('faq2Q'), a: t('faq2A') },
                ].map((item, idx) => (
                  <details
                    key={idx}
                    open={idx === 0}
                    className="mwg-details group rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4"
                  >
                    <summary className="cursor-pointer list-none font-semibold text-sm text-[var(--text-primary)] flex items-center justify-between gap-3">
                      <span>{item.q}</span>
                      <span aria-hidden="true" className="text-[var(--accent)] font-mono group-open:rotate-45 transition-transform">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            {/* Applications */}
            <div className="cv-auto">
              <h2 className="text-xl font-bold text-[var(--text-primary)] mb-5">
                {t('applications')}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {INDUSTRIES.map((ind) => (
                  <Link
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    className="group flex items-center gap-2.5 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] transition-all"
                  >
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: ind.color }}
                    />
                    <span className="text-sm text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                      {ind.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-5">
            <div className="sticky top-[88px] flex flex-col gap-5">
              <div className="p-5 rounded-2xl border border-[var(--accent)] bg-[rgba(14,165,233,0.06)]">
                <h3 className="font-bold text-[var(--text-primary)] mb-2">
                  {t('sidebarRFQ')}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mb-4">
                  {t('sidebarRFQDesc')}
                </p>
                <Link
                  href={`/rfq?product=${valve.slug}`}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-[var(--accent)] text-white font-semibold rounded-xl hover:bg-[#0284c7] transition-colors mb-3"
                >
                  <ChatTeardropText size={18} weight="bold" aria-hidden="true" />
                  {tc('requestQuote')}
                </Link>
                <div className="space-y-2 pt-3 border-t border-[var(--border)] text-xs">
                  <a
                    href={`mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(`RFQ: ${valve.name}`)}`}
                    className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  >
                    <Envelope size={14} aria-hidden="true" />
                    <span dir="ltr">{SITE_CONTACT.email}</span>
                  </a>
                  <a
                    href={SITE_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300"
                  >
                    <WhatsappLogo size={14} weight="fill" aria-hidden="true" />
                    <span dir="ltr">{SITE_CONTACT.whatsappDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)]">
                <h3 className="font-bold text-[var(--text-primary)] mb-4">
                  {t('sidebarDownloads')}
                </h3>
                <div className="flex flex-col gap-2">
                  {[
                    { label: `${valve.name} Datasheet`, type: 'PDF' },
                    { label: 'Dimensional GA Drawing', type: 'DWG' },
                    { label: 'EN 10204 3.1 Sample MTC', type: 'PDF' },
                    { label: 'API 598 / ISO 15848 ITP', type: 'PDF' },
                  ].map((dl) => (
                    <a
                      key={dl.label}
                      href={`mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(`Document Request: ${dl.label}`)}`}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-raised)] hover:border-[var(--border-strong)] transition-all group"
                    >
                      <span className="text-xs text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                        {dl.label}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono text-[var(--accent)]">{dl.type}</span>
                        <DownloadSimple size={14} className="text-[var(--text-muted)] group-hover:text-[var(--accent)]" aria-hidden="true" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)]">
                <h3 className="font-bold text-[var(--text-primary)] mb-4">
                  {t('sidebarRelated')}
                </h3>
                <div className="flex flex-col gap-2">
                  {relatedValves.map((rv) => (
                    <Link
                      key={rv.slug}
                      href={`/products/${rv.slug}`}
                      className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[var(--bg-raised)] transition-colors group"
                    >
                      <span className="text-sm text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors">
                        {rv.name}
                      </span>
                      <ArrowUpRight size={14} className="text-[var(--text-muted)]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
