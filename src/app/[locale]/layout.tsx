import type { Metadata } from 'next';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { SITE_CONTACT } from '@/data/valves';
import { buildSeoMetadata, SITE_URL } from '@/lib/seo';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { QuickInquiryPopover } from '@/components/ui/QuickInquiryPopover';
import { LanguageSwitcher } from '@/components/i18n/LanguageSwitcher';
import GoogleAnalytics from '../components/GoogleAnalytics';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'seo' });
  const base = buildSeoMetadata({
    locale,
    path: '',
    title: t('defaultTitle'),
    description: t('defaultDesc'),
  });

  return {
    metadataBase: new URL(SITE_URL),
    ...base,
    keywords: [
      'industrial valves',
      'super duplex cryogenic valve',
      'hydrogen ball valve',
      'CCUS CO2 gate valve',
      'API 6D trunnion ball valve',
      'BS 6364 cryogenic valve',
      'ISO 15848-1 Class AH',
    ],
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const isRTL = locale === 'ar';

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_CONTACT.url}/#organization`,
    name: SITE_CONTACT.brand,
    url: SITE_CONTACT.url,
    logo: `${SITE_CONTACT.url}/logo.svg`,
    email: SITE_CONTACT.email,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: SITE_CONTACT.email,
        telephone: '+1-786-408-2951',
        availableLanguage: ['English', 'German', 'Spanish', 'Arabic'],
      },
    ],
  };

  return (
    <html lang={locale} dir={isRTL ? 'rtl' : 'ltr'} className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className="antialiased">
        <div className="scroll-progress-bar" aria-hidden="true" />
        <GoogleAnalytics />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <div className="grain-overlay" aria-hidden="true" />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <QuickInquiryPopover />
          <LanguageSwitcher />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
