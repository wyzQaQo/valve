import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { INDUSTRIES, BASE_TYPES } from '@/data/valves';
import { buildSeoMetadata } from '@/lib/seo';
import { Wrench, ArrowRight } from '@phosphor-icons/react/dist/ssr';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seo' });
  return buildSeoMetadata({
    locale,
    path: '/solutions',
    title: t('solutionsTitle'),
    description: t('solutionsDesc'),
  });
}

const INDUSTRY_SOLUTIONS: Record<
  string,
  { slugs: string[]; challenge: string; benefit: string }
> = {
  'hydrogen-ccus': {
    slugs: ['super-duplex-cryogenic-valve', 'ball-valve', 'gate-valve', 'control-valve'],
    challenge: 'Hydrogen permeation, dense-phase CO2 RGD blistering, and sub-zero embrittlement.',
    benefit: 'Forged F53/F55 & 316L extended-bonnet valves with ISO 15848-1 Class AH helium sealing.',
  },
  'oil-gas': {
    slugs: ['ball-valve', 'gate-valve', 'globe-valve', 'check-valve'],
    challenge: 'High pipeline pressures, sour H2S corrosion, and remote emergency shutdown duty.',
    benefit: 'API 6D trunnion ball and API 600 gate valves compliant with NACE MR0175.',
  },
  chemical: {
    slugs: ['ball-valve', 'butterfly-valve', 'diaphragm-valve', 'plug-valve'],
    challenge: 'Chloride attack, volatile fugitive emissions, and flammable chemical isolation.',
    benefit: 'Super Duplex, 316L, and PTFE-lined valves with live-loaded low-emission packing.',
  },
  'water-treatment': {
    slugs: ['butterfly-valve', 'gate-valve', 'check-valve', 'control-valve'],
    challenge: 'Large-diameter desalination and water mains requiring low headloss and saline resistance.',
    benefit: 'EN 593 eccentric butterfly and Duplex 2205 non-slam check valves.',
  },
  'power-generation': {
    slugs: ['globe-valve', 'gate-valve', 'control-valve', 'relief-valve'],
    challenge: 'High-pressure steam cycling, feedwater cavitation, and overpressure protection.',
    benefit: 'ASME Class 900–2500 pressure-seal valves and multi-stage anti-cavitation trim.',
  },
  pharmaceutical: {
    slugs: ['diaphragm-valve', 'ball-valve', 'needle-valve'],
    challenge: 'Sterile CIP/SIP thermal cycles, drainability, and strict batch alloy traceability.',
    benefit: '316L zero dead-leg diaphragm valves with full EN 10204 3.1 MTC packages.',
  },
  marine: {
    slugs: ['super-duplex-cryogenic-valve', 'butterfly-valve', 'ball-valve', 'check-valve'],
    challenge: 'Offshore salt spray, seawater crevice corrosion, and tight FPSO pipe-rack envelopes.',
    benefit: 'Super Duplex F53/F55 compact wafer/lug and trunnion isolation assemblies.',
  },
};

export default async function SolutionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'solutions' });

  return (
    <div className="min-h-screen pt-[72px]">
      <section className="relative py-20 text-center bg-[var(--bg-deep)] border-b border-[var(--border)] overflow-hidden">
        <div className="grid-lines absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative max-w-4xl mx-auto px-6">
          <span className="badge-industrial mb-5">{t('badge')}</span>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5">
            {t('title1')}{' '}
            <span className="text-gradient-accent">{t('title2')}</span>
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
      </section>

      <section className="py-16 bg-[var(--bg-dark)]">
        <div className="container-grid">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {INDUSTRIES.map((industry) => {
              const data = INDUSTRY_SOLUTIONS[industry.slug];
              const valves = data.slugs
                .map((s) => BASE_TYPES.find((v) => v.slug === s))
                .filter((v): v is NonNullable<typeof v> => Boolean(v));

              return (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="card-cq group flex flex-col bg-[var(--bg-card)] border border-[var(--border)] rounded-xl overflow-hidden hover:border-[var(--accent)]/50 transition-all"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-base)]">
                    <img
                      src={industry.img}
                      alt={industry.alt}
                      width={800}
                      height={500}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to top, var(--bg-card) 0%, transparent 65%)',
                      }}
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="text-xl font-bold mb-2 group-hover:text-[var(--accent)] transition-colors">
                      {industry.name}
                    </h2>
                    <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
                      {industry.tagline}
                    </p>

                    <div className="mb-3 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-red-400">
                        {t('challenge')}
                      </span>
                      <p className="text-xs text-[var(--text-secondary)] mt-1">
                        {data.challenge}
                      </p>
                    </div>

                    <div className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                        {t('solution')}
                      </span>
                      <p className="text-xs text-[var(--text-secondary)] mt-1">
                        {data.benefit}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {valves.map((v) => (
                        <span
                          key={v.slug}
                          className="text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20"
                        >
                          {v.name}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
                      {t('viewSolution')} <ArrowRight size={14} aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cv-auto py-20 bg-[var(--bg-deep)] border-t border-[var(--border)]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">{t('ctaTitle')}</h2>
          <p className="text-[var(--text-secondary)] mb-8 max-w-xl mx-auto">
            {t('ctaSubtitle')}
          </p>
          <Link
            href="/rfq"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[var(--accent)] text-white font-semibold rounded-lg hover:bg-[#0284c7] transition-all"
          >
            <Wrench size={18} aria-hidden="true" />
            {t('ctaButton')}
          </Link>
        </div>
      </section>
    </div>
  );
}
