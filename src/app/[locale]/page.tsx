import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildSeoMetadata } from '@/lib/seo';
import { HeroSection } from '@/components/home/HeroSection';
import { BlueOceanSection } from '@/components/home/BlueOceanSection';
import { ProductCategoriesSection } from '@/components/home/ProductCategoriesSection';
import { IndustriesSection } from '@/components/home/IndustriesSection';
import { StatsSection } from '@/components/home/StatsSection';
import { SEOParameterSection } from '@/components/home/SEOParameterSection';
import { RFQSection } from '@/components/home/RFQSection';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seo' });
  return buildSeoMetadata({
    locale,
    path: '',
    title: t('defaultTitle'),
    description: t('defaultDesc'),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <BlueOceanSection />
      <ProductCategoriesSection />
      <IndustriesSection />
      <StatsSection />
      <SEOParameterSection />
      <RFQSection />
    </>
  );
}
