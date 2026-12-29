import type { Metadata } from 'next';
import { routing, type Locale } from '@/i18n/routing';

export const SITE_URL = 'https://100valves.com';
export const SITE_NAME = '100valves';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-valve-hero.jpg`;

/** Strict character budgets from seo-skills markets.json */
const MARKET_LIMITS: Record<Locale, { titleMax: number; descMax: number; ogLocale: string }> = {
  en: { titleMax: 60, descMax: 155, ogLocale: 'en_US' },
  de: { titleMax: 65, descMax: 150, ogLocale: 'de_DE' },
  es: { titleMax: 60, descMax: 155, ogLocale: 'es_ES' },
  ar: { titleMax: 60, descMax: 155, ogLocale: 'ar_SA' },
};

export function clampText(text: string, max: number): string {
  if (text.length <= max) return text;
  const slice = text.slice(0, max);
  const lastSpace = slice.lastIndexOf(' ');
  return (lastSpace > max * 0.6 ? slice.slice(0, lastSpace) : slice).replace(
    /[\s|,–—-]+$/,
    ''
  );
}

/**
 * Build per-route SEO metadata with self-referencing absolute HTTPS canonical
 * and bidirectional absolute HTTPS hreflang alternates (en, de, es, ar + x-default).
 */
export function buildSeoMetadata({
  locale,
  path,
  title,
  description,
  image = DEFAULT_OG_IMAGE,
}: {
  locale: string;
  /** Locale-neutral path, e.g. "" for home, "/products", "/products/ball-valve". */
  path: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const safeLocale: Locale = routing.locales.includes(locale as Locale)
    ? (locale as Locale)
    : 'en';
  const limits = MARKET_LIMITS[safeLocale];
  const cleanPath = path ? (path.startsWith('/') ? path : `/${path}`) : '';
  const canonical = `${SITE_URL}/${safeLocale}${cleanPath}`;
  const fullImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  const suffix = ' | 100valves';
  const coreTitle = title.replace(/\s*\|\s*(100valves|ValveMaster)\s*$/i, '').trim();
  const clampedTitle = `${clampText(coreTitle, limits.titleMax - suffix.length)}${suffix}`;
  const clampedDesc = clampText(description, limits.descMax);

  const languages: Record<string, string> = {
    ...Object.fromEntries(
      routing.locales.map((l) => [l, `${SITE_URL}/${l}${cleanPath}`])
    ),
    'x-default': `${SITE_URL}/en${cleanPath}`,
  };

  return {
    title: { absolute: clampedTitle },
    description: clampedDesc,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: 'website',
      locale: limits.ogLocale,
      url: canonical,
      siteName: SITE_NAME,
      title: clampedTitle,
      description: clampedDesc,
      images: [{ url: fullImage, width: 1200, height: 630, alt: clampedTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: clampedTitle,
      description: clampedDesc,
      images: [fullImage],
    },
  };
}
