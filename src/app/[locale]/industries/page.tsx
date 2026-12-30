import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { INDUSTRIES } from '@/data/valves';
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
    path: '/industries',
    title: t('industriesTitle'),
    description: t('industriesDesc'),
  });
}

export default async function IndustriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'industries.index' });

  return (
    <div className="min-h-screen pt-[72px]">
      <div
        className="py-16 border-b border-[var(--border)]"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(14,165,233,0.1) 0%, transparent 70%)',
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

      <div className="container-grid py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="card-cq group relative flex flex-col rounded-2xl overflow-hidden border border-[var(--border)] hover:border-[var(--border-strong)] transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-base)]">
                <img
                  src={industry.img}
                  alt={industry.alt}
                  width={800}
                  height={560}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to top, ${industry.color}cc 0%, transparent 65%)`,
                  }}
                />
              </div>
              <div className="flex flex-col gap-3 p-5 bg-[var(--bg-surface)] flex-1">
                <div className="flex items-start justify-between">
                  <h2 className="font-bold text-[var(--text-primary)] text-lg group-hover:text-[var(--accent)] transition-colors">
                    {industry.name}
                  </h2>
                  <ArrowUpRight
                    size={18}
                    className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {industry.tagline}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2 mt-auto border-t border-[var(--border)]">
                  {industry.specs.map((spec) => (
                    <span
                      key={spec}
                      className="badge-industrial text-[10px] px-2 py-0.5"
                      dir="ltr"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
