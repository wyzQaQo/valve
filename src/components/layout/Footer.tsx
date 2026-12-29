import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { Envelope, WhatsappLogo } from '@phosphor-icons/react/dist/ssr';
import { BASE_TYPES, INDUSTRIES, SITE_CONTACT } from '@/data/valves';

const LOCALE_NAMES: Record<string, string> = {
  en: 'English (EN)',
  de: 'Deutsch (DE)',
  es: 'Español (ES)',
  ar: 'العربية (AR)',
};

export async function Footer() {
  const t = await getTranslations('footer');
  const year = new Date().getFullYear();

  return (
    <footer className="cv-auto bg-[#030b16] border-t border-[rgba(14,165,233,0.12)]">
      <div className="container-grid py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          {/* Brand + Contact */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <img
                src="/logo.svg"
                alt="100valves logo"
                width={30}
                height={30}
                className="rounded-md"
              />
              <span className="font-bold text-lg text-[var(--text-primary)]" dir="ltr">
                100<span className="text-[var(--accent)]">valves</span>
              </span>
            </Link>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6 max-w-[300px]">
              {t('description')}
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              >
                <Envelope size={16} className="text-[var(--accent)] flex-shrink-0" aria-hidden="true" />
                <span dir="ltr">{SITE_CONTACT.email}</span>
              </a>
              <a
                href={SITE_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <WhatsappLogo size={16} weight="fill" className="text-[#25D366] flex-shrink-0" aria-hidden="true" />
                <span dir="ltr">{SITE_CONTACT.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-4">
              {t('products')}
            </h3>
            <ul className="flex flex-col gap-2.5">
              {BASE_TYPES.slice(0, 6).map((b) => (
                <li key={b.slug}>
                  <Link
                    href={`/products/${b.slug}`}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-4">
              {t('industries')}
            </h3>
            <ul className="flex flex-col gap-2.5">
              {INDUSTRIES.slice(0, 6).map((i) => (
                <li key={i.slug}>
                  <Link
                    href={`/industries/${i.slug}`}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    {i.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering */}
          <div>
            <h3 className="text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-4">
              {t('engineering')}
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link
                  href="/products/super-duplex-cryogenic-valve"
                  className="text-sm text-[var(--accent)] hover:underline"
                >
                  {t('cryoLink')}
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions"
                  className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  {t('solutionsLink')}
                </Link>
              </li>
              <li>
                <Link
                  href="/rfq"
                  className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  {t('requestQuote')}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  {t('contactUs')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h3 className="text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-4">
              {t('languages')}
            </h3>
            <ul className="flex flex-col gap-2.5">
              {routing.locales.map((loc) => (
                <li key={loc}>
                  <Link
                    href="/"
                    locale={loc}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    {LOCALE_NAMES[loc]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--border)] pt-8 mb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-[var(--text-muted)] me-2">{t('certified')}</span>
            {['ASME B16.34', 'API 6D', 'API 600', 'BS 6364', 'ISO 15848-1 Class AH', 'NACE MR0175', 'EN 10204 3.1'].map((std) => (
              <span key={std} className="badge-industrial" dir="ltr">
                {std}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-[var(--border)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--text-muted)]">
            {t('copyright', { year })}
          </p>
          <a
            href={`mailto:${SITE_CONTACT.email}`}
            className="text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)]"
            dir="ltr"
          >
            {SITE_CONTACT.email} · {SITE_CONTACT.whatsappDisplay}
          </a>
        </div>
      </div>
    </footer>
  );
}
