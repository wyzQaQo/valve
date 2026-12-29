'use client';

import { useState, useRef, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { Globe, CaretDown } from '@phosphor-icons/react';

const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  de: 'Deutsch',
  es: 'Español',
  ar: 'العربية',
};

const LOCALE_CODES: Record<Locale, string> = {
  en: 'EN',
  de: 'DE',
  es: 'ES',
  ar: 'AR',
};

export function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale() as Locale;
  const t = useTranslations('common');

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function switchLocale(locale: Locale) {
    setOpen(false);
    router.replace(pathname, { locale });
  }

  return (
    <div ref={ref} className="fixed bottom-20 end-6 z-50">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--bg-card)]/95 border border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-all shadow-lg backdrop-blur"
        aria-label={t('switchLanguage')}
      >
        <Globe size={15} className="text-[var(--accent)]" aria-hidden="true" />
        <span>{LOCALE_CODES[currentLocale]} · {LOCALE_LABELS[currentLocale]}</span>
        <CaretDown size={12} className={open ? 'rotate-180 transition-transform' : 'transition-transform'} aria-hidden="true" />
      </button>

      {open && (
        <div className="absolute bottom-full end-0 mb-2 w-44 rounded-lg bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-xl shadow-black/60 overflow-hidden">
          {routing.locales.map((locale) => (
            <button
              key={locale}
              type="button"
              onClick={() => switchLocale(locale)}
              className={`flex items-center justify-between w-full px-3.5 py-2.5 text-xs transition-colors hover:bg-[var(--accent)]/15 ${
                locale === currentLocale
                  ? 'text-[var(--accent)] bg-[var(--accent)]/10 font-semibold'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <span>{LOCALE_LABELS[locale]}</span>
              <span className="font-mono text-[10px] opacity-80">{LOCALE_CODES[locale]}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
