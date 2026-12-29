import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import {
  BASE_TYPES,
  MATERIALS,
  INDUSTRIES,
  SITE_CONTACT,
  generateAllSeoCombos,
  parseAttributeSlug,
  findActuation,
  findMaterial,
  findConnection,
  findPressure,
  buildComboTitle,
} from '@/data/valves';
import { buildSeoMetadata } from '@/lib/seo';
import { ComboHero } from '@/components/product/ComboHero';
import { ComboSchema } from '@/components/product/ComboSchema';
import { ComboSidebar } from '@/components/product/ComboSidebar';

export function generateStaticParams() {
  return generateAllSeoCombos().map(({ category, attribute }) => ({
    category,
    attribute,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string; attribute: string }>;
}): Promise<Metadata> {
  const { locale, category, attribute } = await params;
  const valve = BASE_TYPES.find((b) => b.slug === category);
  if (!valve) return {};

  const attrs = parseAttributeSlug(attribute);
  const title = buildComboTitle(valve.name, attrs);
  const attrNames = attrs.map((a) => a.name).join(', ');
  const desc = `${title} engineered with ${attrNames}. ASME B16.34, API 6D, BS 6364 & EN 10204 3.1 MTC documentation.`;

  return buildSeoMetadata({
    locale,
    path: `/products/${category}/${attribute}`,
    title,
    description: desc,
    image: valve.image,
  });
}

export default async function AttributeProductPage({
  params,
}: {
  params: Promise<{ locale: string; category: string; attribute: string }>;
}) {
  const { locale, category, attribute } = await params;
  setRequestLocale(locale);

  const valve = BASE_TYPES.find((b) => b.slug === category);
  if (!valve) notFound();

  const attrs = parseAttributeSlug(attribute);
  if (attrs.length === 0) notFound();

  const t = await getTranslations({ locale, namespace: 'products.attribute' });
  const tc = await getTranslations({ locale, namespace: 'common' });

  const actuation = findActuation(attrs);
  const material = findMaterial(attrs);
  const connection = findConnection(attrs);
  const pressure = findPressure(attrs);

  const title = buildComboTitle(valve.name, attrs);
  const relatedCombos = generateAllSeoCombos()
    .filter((c) => c.category === category && c.attribute !== attribute)
    .slice(0, 6);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: title,
    description: `${valve.desc} ${attrs.map((a) => a.name).join(', ')} configuration.`,
    category: `Industrial Valves > ${valve.name}`,
    brand: { '@type': 'Brand', name: SITE_CONTACT.brand },
    manufacturer: {
      '@type': 'Organization',
      name: SITE_CONTACT.brand,
      url: SITE_CONTACT.url,
    },
    additionalProperty: attrs.map((a) => ({
      '@type': 'PropertyValue',
      name: a.type.charAt(0).toUpperCase() + a.type.slice(1),
      value: a.name,
    })),
  };

  const isCryo = category === 'super-duplex-cryogenic-valve';

  return (
    <div className="pt-[72px]">
      <ComboSchema
        data={schema}
        locale={locale}
        category={category}
        attribute={attribute}
        image={valve.image}
      />

      {/* Breadcrumb */}
      <div className="bg-[var(--bg-surface)] border-b border-[var(--border)]">
        <div className="container-grid py-3">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <Link href="/" className="hover:text-[var(--accent)]">
              {tc('home')}
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[var(--accent)]">
              {tc('products')}
            </Link>
            <span>/</span>
            <Link href={`/products/${valve.slug}`} className="hover:text-[var(--accent)]">
              {valve.name}
            </Link>
            <span>/</span>
            <span className="text-[var(--text-secondary)]">
              {attrs.map((a) => a.name).join(' + ')}
            </span>
          </nav>
        </div>
      </div>

      <ComboHero
        title={title}
        valve={valve}
        attrs={attrs}
        actuation={actuation}
        material={material}
        connection={connection}
        pressure={pressure}
      />

      <section className="py-16">
        <div className="container-grid">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12">
            <div className="space-y-14">
              {/* Technical Specs */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] mb-6">
                  {t('specifications')}
                </h2>
                <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
                  <table className="w-full text-sm text-start">
                    <thead>
                      <tr className="bg-[var(--bg-raised)] border-b border-[var(--border)]">
                        <th className="text-start px-5 py-3 font-semibold text-[var(--text-primary)] w-[220px]">
                          {t('paramCol')}
                        </th>
                        <th className="text-start px-5 py-3 font-semibold text-[var(--text-primary)]">
                          {t('valueCol')}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { k: 'Valve Family', v: valve.name },
                        { k: 'Reference Standard', v: isCryo ? 'API 6D / API 600 / BS 6364 / ISO 28921-1' : `${valve.code}, ASME B16.34` },
                        { k: 'Body Metallurgy', v: material?.name ?? 'F53/F55 Super Duplex / 316L / WCB' },
                        { k: 'Trim / Seat', v: isCryo ? 'Stellite 6 / HVOF Carbide or RGD PCTFE/PEEK' : '316 SS / Stellite 6 / RPTFE' },
                        { k: 'Connection Type', v: connection?.name ?? 'Flanged RF/RTJ / Butt Weld' },
                        { k: 'Connection Standard', v: connection?.detail ?? 'ASME B16.5 / ASME B16.25 / EN 1092-1' },
                        { k: 'Nominal Size', v: 'DN15 (1/2") – DN600 (24")' },
                        { k: 'Pressure Class', v: pressure?.name ?? 'PN16 – Class 1500' },
                        { k: 'Temperature Window', v: isCryo ? '-50°C to +250°C (F53/F55) / -196°C (316L Cryo)' : '-29°C to +260°C' },
                        { k: 'Fugitive Emissions', v: 'ISO 15848-1 Class AH (Helium live-loaded packing option)' },
                        { k: 'Actuation', v: actuation?.detail ?? 'Manual / Pneumatic / Electric' },
                        { k: 'Documentation', v: 'EN 10204 3.1 MTC, API 598 / API 6D Test Report, PMI' },
                      ].map((row, i) => (
                        <tr
                          key={row.k}
                          className={`border-b border-[var(--border)] last:border-b-0 ${
                            i % 2 === 0 ? 'bg-transparent' : 'bg-[var(--bg-surface)]'
                          }`}
                        >
                          <td className="px-5 py-3 text-[var(--text-secondary)] font-medium">
                            {row.k}
                          </td>
                          <td className="px-5 py-3 text-[var(--text-primary)] font-mono text-xs" dir="ltr">
                            {row.v}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Material Comparison */}
              <section className="cv-auto">
                <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] mb-6">
                  {t('materialOptions')}
                </h2>
                <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
                  <table className="w-full text-sm min-w-[600px] text-start">
                    <thead>
                      <tr className="bg-[var(--bg-raised)] border-b border-[var(--border)]">
                        <th className="text-start px-4 py-3 font-semibold text-[var(--text-primary)]">Alloy</th>
                        <th className="text-start px-4 py-3 font-semibold text-[var(--text-primary)]">Corrosion / PREN</th>
                        <th className="text-start px-4 py-3 font-semibold text-[var(--text-primary)]">Temp Range</th>
                        <th className="text-start px-4 py-3 font-semibold text-[var(--text-primary)]">Specification</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MATERIALS.map((m, i) => {
                        const isSel = m.slug === material?.slug;
                        return (
                          <tr
                            key={m.slug}
                            className={`border-b border-[var(--border)] last:border-b-0 ${
                              isSel ? 'bg-[rgba(14,165,233,0.08)]' : i % 2 === 0 ? '' : 'bg-[var(--bg-surface)]'
                            }`}
                          >
                            <td className={`px-4 py-3 font-semibold ${isSel ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'}`}>
                              {m.short} {isSel && '✓'}
                            </td>
                            <td className="px-4 py-3 text-[var(--text-secondary)] text-xs">
                              {m.slug === 'super-duplex-f53' ? 'PREN >= 40 (Superior)' : m.slug === 'duplex' ? 'PREN >= 35 (High)' : 'Industrial Standard'}
                            </td>
                            <td className="px-4 py-3 text-[var(--text-secondary)] text-xs font-mono" dir="ltr">
                              {m.slug === '316l' ? '-196°C to +425°C' : m.slug === 'super-duplex-f53' ? '-50°C to +250°C' : '-29°C to +425°C'}
                            </td>
                            <td className="px-4 py-3 text-[var(--text-secondary)] text-xs">{m.name}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Industry Applications */}
              <section className="cv-auto">
                <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] mb-6">
                  {t('industryApps')}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {INDUSTRIES.slice(0, 4).map((ind) => (
                    <Link
                      key={ind.slug}
                      href={`/industries/${ind.slug}`}
                      className="group flex items-start gap-4 p-5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-raised)] transition-all"
                    >
                      <div
                        className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center text-white text-base font-bold"
                        style={{ backgroundColor: ind.color }}
                      >
                        {ind.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors mb-1">
                          {ind.name}
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)]">{ind.tagline}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              {/* Related combos */}
              {relatedCombos.length > 0 && (
                <section className="cv-auto">
                  <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] mb-6">
                    {t('relatedHeading', { name: valve.name })}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {relatedCombos.map((combo) => {
                      const cAttrs = parseAttributeSlug(combo.attribute);
                      const cTitle = buildComboTitle(valve.name, cAttrs);
                      return (
                        <Link
                          key={combo.attribute}
                          href={`/products/${combo.category}/${combo.attribute}`}
                          className="group flex items-center justify-between p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-raised)] transition-all"
                        >
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                              {cTitle}
                            </h3>
                          </div>
                          <span className="flex-shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)] ms-3">
                            →
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>

            <ComboSidebar valve={valve} attrs={attrs} />
          </div>
        </div>
      </section>
    </div>
  );
}
