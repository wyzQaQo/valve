import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { RFQSection } from '@/components/home/RFQSection';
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
    path: '/rfq',
    title: t('rfqTitle'),
    description: t('rfqDesc'),
  });
}

export default async function RFQPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'rfq' });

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
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
            {t('pageTitle')}
          </h1>
          <p className="text-[var(--text-secondary)] text-lg md:text-xl max-w-[620px]">
            {t('pageSubtitle')}
          </p>
        </div>
      </div>
      <RFQSection />
    </div>
  );
}
