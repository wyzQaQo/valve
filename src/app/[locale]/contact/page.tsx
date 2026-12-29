import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Envelope, WhatsappLogo, ShieldCheck, Clock } from '@phosphor-icons/react/dist/ssr';
import { SITE_CONTACT } from '@/data/valves';
import { buildSeoMetadata } from '@/lib/seo';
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
    path: '/contact',
    title: t('contactTitle'),
    description: t('contactDesc'),
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'contact' });

  const items = [
    {
      icon: Envelope,
      label: t('emailLabel'),
      value: SITE_CONTACT.email,
      href: `mailto:${SITE_CONTACT.email}`,
      ltr: true,
    },
    {
      icon: WhatsappLogo,
      label: t('phoneLabel'),
      value: SITE_CONTACT.whatsappDisplay,
      href: SITE_CONTACT.whatsappUrl,
      ltr: true,
      external: true,
    },
    {
      icon: ShieldCheck,
      label: t('standardsLabel'),
      value: t('standardsValue'),
      href: '#rfq',
      ltr: true,
    },
    {
      icon: Clock,
      label: t('hoursLabel'),
      value: t('hours'),
      href: '#rfq',
      ltr: false,
    },
  ];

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
            {t('title')}
          </h1>
          <p className="text-[var(--text-secondary)] text-lg md:text-xl max-w-[600px]">
            {t('subtitle')}
          </p>
        </div>
      </div>

      <div className="container-grid py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map(({ icon: Icon, label, value, href, ltr, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="flex items-start gap-4 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-[rgba(14,165,233,0.1)] flex items-center justify-center flex-shrink-0">
                <Icon size={22} className="text-[var(--accent)]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-1">
                  {label}
                </p>
                <p
                  className="text-[var(--text-primary)] font-medium group-hover:text-[var(--accent)] transition-colors"
                  dir={ltr ? 'ltr' : undefined}
                >
                  {value}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>

      <RFQSection />
    </div>
  );
}
