import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { INDUSTRIES, BASE_TYPES, ENGINEERING_STANDARDS } from '@/data/valves';
import { buildSeoMetadata } from '@/lib/seo';
import AnimatedContent from '@/components/react-bits/AnimatedContent';
import {
  Factory,
  Wrench,
  ShieldCheck,
  CheckCircle,
  ArrowRight,
  Envelope,
} from '@phosphor-icons/react/dist/ssr';

interface IndustryDetail {
  challenge: string;
  painPoints: { title: string; desc: string }[];
  valves: { slug: string; reason: string }[];
  standards: string[];
  specs: string[];
}

const INDUSTRY_DETAILS: Record<string, IndustryDetail> = {
  'hydrogen-ccus': {
    challenge:
      'Green hydrogen compression, LNG/LH2 cold boxes, and dense-phase supercritical CO2 capture demand zero-porosity forged bodies, RGD-resistant seats, and helium-tight stem sealing.',
    painPoints: [
      {
        title: 'Hydrogen Permeation & Embrittlement',
        desc: 'Forged fine-grain ASTM A182 F316L / F53 bodies and ISO 15848-1 Class AH helium-tested live-loaded stem seals.',
      },
      {
        title: 'Dense-Phase CO2 RGD & Wet Corrosion',
        desc: 'Super Duplex F53/F55 (PREN >= 40) paired with NORSOK M-710 RGD-qualified or HVOF metal-to-metal seats.',
      },
      {
        title: 'Cryogenic Thermal Contraction (-196°C)',
        desc: 'BS 6364 extended bonnet columns and upstream cavity pressure-relief holes prevent stem icing and trapped gas overpressure.',
      },
    ],
    valves: [
      { slug: 'super-duplex-cryogenic-valve', reason: 'Extended-bonnet F53/F55 & 316L ball and gate valves up to Class 1500' },
      { slug: 'ball-valve', reason: 'Trunnion-mounted API 6D DBB isolation for H2 & CO2 trunklines' },
      { slug: 'gate-valve', reason: 'Flexible-wedge Stellite 6 gate valves for high-pressure headers' },
      { slug: 'check-valve', reason: 'Low-emission dual-plate check valves protecting H2 compressors' },
      { slug: 'control-valve', reason: 'Multi-stage anti-cavitation trim for CO2 pressure letdown' },
    ],
    standards: ['BS 6364 / ISO 28921-1', 'ISO 15848-1 Class AH', 'API 6D / API 600', 'NACE MR0175 / ISO 15156'],
    specs: ['Class 300–1500', '-196°C to +260°C', 'DN15–DN600'],
  },
  'oil-gas': {
    challenge:
      'High pressures, sour H2S environments, and remote pipeline actuation require API 6D and NACE-compliant isolation valves.',
    painPoints: [
      { title: 'Sour Service (H2S)', desc: 'NACE MR0175 metallurgy compliance for upstream and midstream hydrocarbon lines.' },
      { title: 'High-Pressure Cycling', desc: 'API 6D trunnion ball and pressure-seal gate valves up to ASME Class 2500.' },
      { title: 'Remote ESD Actuation', desc: 'Pneumatic and hydraulic fail-safe actuators sized with full torque margins.' },
    ],
    valves: [
      { slug: 'ball-valve', reason: 'Trunnion-mounted DBB isolation up to Class 2500' },
      { slug: 'gate-valve', reason: 'Full-bore OS&Y gate valves for piggable trunklines' },
      { slug: 'check-valve', reason: 'API 594 dual-plate check valves preventing backflow' },
      { slug: 'globe-valve', reason: 'Hardfaced globe valves for severe process throttling' },
    ],
    standards: ['API 6D / API 600', 'ASME B16.34', 'NACE MR0175 / ISO 15156', 'EN 10204 3.1 MTC'],
    specs: ['Class 150–2500', '-46°C to +425°C', 'DN15–DN1200'],
  },
  chemical: {
    challenge:
      'Aggressive acids, chlorides, thermal cycling, and fugitive-emission limits demand corrosion-resistant alloys and low-emission packing.',
    painPoints: [
      { title: 'Chloride Pitting & Corrosion', desc: 'Super Duplex F53/F55, 316L, and PTFE/PFA lined bodies resist aggressive chemical streams.' },
      { title: 'Fugitive Emission Control', desc: 'Live-loaded PTFE/graphite stem packing tested to ISO 15848-1.' },
      { title: 'Fire-Safe Backup Sealing', desc: 'API 607 secondary metal sealing for flammable solvent and monomer lines.' },
    ],
    valves: [
      { slug: 'ball-valve', reason: 'Anti-static fire-safe 316L and lined ball valves' },
      { slug: 'butterfly-valve', reason: 'Triple-offset metal-seated and PTFE-lined butterfly valves' },
      { slug: 'diaphragm-valve', reason: 'Weir-type lined diaphragm valves for corrosive dosing' },
      { slug: 'plug-valve', reason: 'PTFE-sleeved plug valves for cavity-free shutoff' },
    ],
    standards: ['ISO 15848-1 Class AH', 'ASME B16.34', 'EN 10204 3.1 MTC'],
    specs: ['PN16–PN100', '-29°C to +260°C', 'DN15–DN600'],
  },
  'water-treatment': {
    challenge:
      'Municipal, desalination, and industrial water loops demand low headloss, seawater pitting resistance, and durable coatings.',
    painPoints: [
      { title: 'Seawater & Brine Corrosion', desc: 'Duplex 2205 and Super Duplex F53/F55 trim resist saline corrosion in RO desalination.' },
      { title: 'Low Headloss Isolation', desc: 'Double-eccentric butterfly valves reduce pumping energy losses.' },
      { title: 'Water Hammer Protection', desc: 'Spring-assisted check valves limit pressure spikes on pump trip.' },
    ],
    valves: [
      { slug: 'butterfly-valve', reason: 'EN 593 flanged butterfly valves for large-bore mains' },
      { slug: 'gate-valve', reason: 'Resilient and metal-seated gate valves for isolation' },
      { slug: 'check-valve', reason: 'Non-slam check valves for high-head pump discharge' },
      { slug: 'control-valve', reason: 'Modulating globe valves for pressure and flow regulation' },
    ],
    standards: ['ASME B16.34', 'EN 10204 3.1 MTC'],
    specs: ['PN10–PN40', '-10°C to +90°C', 'DN50–DN2000'],
  },
  'power-generation': {
    challenge:
      'High-pressure steam, boiler feedwater, and thermal cycling require pressure-seal bonnets and chrome-moly alloy bodies.',
    painPoints: [
      { title: 'High-Pressure Steam', desc: 'ASME Class 900–2500 pressure-seal gate and globe valves.' },
      { title: 'Cavitation & Flashing', desc: 'Multi-stage labyrinth cages in boiler feedwater control valves.' },
      { title: 'Overpressure Safety', desc: 'Spring-loaded ASME relief valves protecting drums and headers.' },
    ],
    valves: [
      { slug: 'globe-valve', reason: 'Pressure-seal bonnet globe valves for steam isolation' },
      { slug: 'gate-valve', reason: 'Flexible-wedge high-pressure steam gate valves' },
      { slug: 'control-valve', reason: 'Cage-guided low-noise steam and feedwater control valves' },
      { slug: 'relief-valve', reason: 'High-temperature spring-loaded safety relief valves' },
    ],
    standards: ['ASME B16.34', 'API 6D / API 600', 'EN 10204 3.1 MTC'],
    specs: ['Class 300–2500', '-29°C to +600°C', 'DN15–DN600'],
  },
  pharmaceutical: {
    challenge:
      'Clean-in-place (CIP) and steam-in-place (SIP) hygienic loops require smooth 316L surfaces, drainable bodies, and full heat-number traceability.',
    painPoints: [
      { title: 'Zero Dead-Leg Geometry', desc: 'Weir diaphragm valves prevent media entrapment in WFI loops.' },
      { title: 'CIP / SIP Thermal Cycles', desc: 'PTFE/EPDM diaphragms withstand repeated steam sterilization cycles.' },
      { title: 'Material Traceability', desc: 'Full EN 10204 3.1 mill certificates and surface-finish verification.' },
    ],
    valves: [
      { slug: 'diaphragm-valve', reason: 'Drainable 316L diaphragm valves for sterile transfer' },
      { slug: 'ball-valve', reason: 'Cavity-filled 316L stainless ball valves for clean utilities' },
      { slug: 'needle-valve', reason: 'Precision 316L sampling and dosing instrumentation valves' },
    ],
    standards: ['EN 10204 3.1 MTC', 'ASME B16.34'],
    specs: ['PN10–PN25', '-10°C to +150°C', 'DN10–DN200'],
  },
  marine: {
    challenge:
      'Offshore platforms and vessel pipe galleries combine seawater corrosion, space constraints, and strict alloy verification.',
    painPoints: [
      { title: 'Saltwater Pitting', desc: 'Super Duplex F53/F55 and Duplex 2205 prevent crevice corrosion in seawater systems.' },
      { title: 'Weight & Space Savings', desc: 'Compact wafer/lug butterfly valves and trunnion ball valves for FPSO modules.' },
      { title: 'Sour & Cryogenic Topsides', desc: 'Combined NACE MR0175 and BS 6364 capability for offshore LNG and CCUS.' },
    ],
    valves: [
      { slug: 'super-duplex-cryogenic-valve', reason: 'F53/F55 offshore CCUS and LNG topside isolation' },
      { slug: 'butterfly-valve', reason: 'Compact double/triple-offset valves for ballast and cooling' },
      { slug: 'ball-valve', reason: 'Fire-safe trunnion ball valves for hydrocarbon process modules' },
      { slug: 'check-valve', reason: 'Dual-plate wafer check valves saving pipe-rack weight' },
    ],
    standards: ['NACE MR0175 / ISO 15156', 'API 6D / API 600', 'BS 6364 / ISO 28921-1', 'EN 10204 3.1 MTC'],
    specs: ['PN16–Class 1500', '-50°C to +250°C', 'DN15–DN600'],
  },
};

export async function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({ industry: industry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; industry: string }>;
}): Promise<Metadata> {
  const { locale, industry: slug } = await params;
  const industry = INDUSTRIES.find((i) => i.slug === slug);
  const detail = INDUSTRY_DETAILS[slug];
  if (!industry) return {};

  return buildSeoMetadata({
    locale,
    path: `/industries/${slug}`,
    title: `${industry.name} Valve Solutions`,
    description: detail?.challenge ?? industry.tagline,
    image: industry.img,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; industry: string }>;
}) {
  const { locale, industry: slug } = await params;
  setRequestLocale(locale);

  const industry = INDUSTRIES.find((i) => i.slug === slug);
  const detail = INDUSTRY_DETAILS[slug];
  if (!industry || !detail) notFound();

  const t = await getTranslations({ locale, namespace: 'industries.detail' });
  const tc = await getTranslations({ locale, namespace: 'common' });

  const valves = detail.valves
    .map((v) => {
      const base = BASE_TYPES.find((b) => b.slug === v.slug);
      return base ? { ...base, reason: v.reason } : null;
    })
    .filter((v): v is NonNullable<typeof v> => v !== null);

  return (
    <div className="min-h-screen pt-[72px]">
      <section className="relative py-16 bg-[var(--bg-deep)] border-b border-[var(--border)] overflow-hidden">
        <div className="grid-lines absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative container-grid">
          <nav className="flex items-center gap-2 text-sm text-[var(--text-muted)] mb-8">
            <Link href="/" className="hover:text-[var(--accent)] transition-colors">
              {tc('home')}
            </Link>
            <span>/</span>
            <Link href="/industries" className="hover:text-[var(--accent)] transition-colors">
              {tc('industries')}
            </Link>
            <span>/</span>
            <span className="text-[var(--text-secondary)]">{industry.name}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedContent direction="horizontal">
              <span className="badge-industrial mb-4" dir="ltr">
                {industry.specs.join(' · ')}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                {industry.name}
              </h1>
              <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
                {detail.challenge}
              </p>
              <div className="flex flex-wrap gap-3 mb-8" dir="ltr">
                {detail.specs.map((spec) => (
                  <span
                    key={spec}
                    className="text-xs font-mono px-3 py-1.5 rounded-lg bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/25 font-medium"
                  >
                    {spec}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/rfq"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent)] text-white font-semibold rounded-lg hover:bg-[#0284c7] transition-all"
                >
                  <Wrench size={18} aria-hidden="true" />
                  {t('submitRFQ')}
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--border-strong)] text-[var(--text-secondary)] font-semibold rounded-lg hover:text-white transition-all"
                >
                  <Envelope size={18} aria-hidden="true" />
                  {t('contactSales')}
                </Link>
              </div>
            </AnimatedContent>

            <AnimatedContent direction="horizontal" reverse>
              <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-[var(--border-strong)]">
                <img
                  src={industry.img}
                  alt={industry.alt}
                  width={900}
                  height={675}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-deep)]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 start-4 flex flex-wrap gap-2">
                  {industry.specs.slice(0, 3).map((spec) => (
                    <span
                      key={spec}
                      className="text-xs font-mono px-2.5 py-1 rounded-full bg-black/70 text-white font-medium backdrop-blur-sm"
                      dir="ltr"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>

      <section className="cv-auto py-20 bg-[var(--bg-dark)]">
        <div className="container-grid">
          <h2 className="text-3xl font-bold mb-3 text-center">{t('challenges')}</h2>
          <p className="text-[var(--text-secondary)] text-center mb-12 max-w-xl mx-auto">
            {t('challengesSubtitle')}
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {detail.painPoints.map((point) => (
              <div
                key={point.title}
                className="p-6 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] h-full"
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--accent)]/15 flex items-center justify-center mb-4">
                  <ShieldCheck size={20} className="text-[var(--accent)]" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold mb-2">{point.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cv-auto py-20 bg-[var(--bg-deep)] border-y border-[var(--border)]">
        <div className="container-grid">
          <h2 className="text-3xl font-bold mb-3 text-center">{t('recommended')}</h2>
          <p className="text-[var(--text-secondary)] text-center mb-12 max-w-xl mx-auto">
            {t('recommendedSubtitle', { name: industry.name })}
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {valves.map((valve) => (
              <Link
                key={valve.slug}
                href={`/products/${valve.slug}`}
                className="card-cq group flex flex-col rounded-xl bg-[var(--bg-card)] border border-[var(--border)] overflow-hidden hover:border-[var(--accent)]/50 transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-base)]">
                  <img
                    src={valve.image}
                    alt={valve.alt}
                    width={600}
                    height={375}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] font-mono text-[var(--accent)] mb-1" dir="ltr">
                    {valve.code}
                  </span>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-[var(--accent)] transition-colors">
                    {valve.name}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 flex-1">
                    {valve.reason}
                  </p>
                  <span className="text-sm font-semibold text-[var(--accent)] flex items-center gap-1">
                    {t('viewProduct')} <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products" className="inline-flex items-center gap-2 text-[var(--accent)] font-semibold hover:underline">
              {t('browseAll')} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="cv-auto py-16 bg-[var(--bg-dark)]">
        <div className="container-grid">
          <h2 className="text-2xl font-bold mb-8 text-center">{t('certs')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {detail.standards.map((stdName) => {
              const full = ENGINEERING_STANDARDS.find((s) => s.name === stdName);
              return (
                <div
                  key={stdName}
                  className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] text-center"
                >
                  <CheckCircle size={20} className="text-emerald-400 mx-auto mb-2" aria-hidden="true" />
                  <div className="text-sm font-bold font-mono" dir="ltr">{stdName}</div>
                  {full && (
                    <div className="text-xs text-[var(--text-muted)] mt-1">{full.desc}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cv-auto py-20 bg-[var(--bg-deep)] border-t border-[var(--border)]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">{t('ctaTitle', { name: industry.name })}</h2>
          <p className="text-[var(--text-secondary)] mb-8 max-w-xl mx-auto">{t('ctaSubtitle')}</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/rfq"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[var(--accent)] text-white font-semibold rounded-lg hover:bg-[#0284c7] transition-all"
            >
              <Factory size={18} aria-hidden="true" />
              {t('submitRFQ')}
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-[var(--border-strong)] text-[var(--text-secondary)] font-semibold rounded-lg hover:text-white transition-all"
            >
              <Envelope size={18} aria-hidden="true" />
              {t('contactSales')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
