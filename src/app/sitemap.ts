import { MetadataRoute } from 'next';
import { BASE_TYPES, INDUSTRIES, generateAllSeoCombos, SITE_CONTACT } from '@/data/valves';
import { routing } from '@/i18n/routing';

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const lastModified = new Date();
  const combos = generateAllSeoCombos();

  for (const locale of routing.locales) {
    const prefix = `${SITE_CONTACT.url}/${locale}`;

    entries.push(
      { url: prefix, lastModified, changeFrequency: 'weekly', priority: 1.0 },
      { url: `${prefix}/products`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
      { url: `${prefix}/industries`, lastModified, changeFrequency: 'weekly', priority: 0.85 },
      { url: `${prefix}/solutions`, lastModified, changeFrequency: 'weekly', priority: 0.85 },
      { url: `${prefix}/rfq`, lastModified, changeFrequency: 'monthly', priority: 0.75 },
      { url: `${prefix}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    );

    for (const valve of BASE_TYPES) {
      entries.push({
        url: `${prefix}/products/${valve.slug}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: valve.featured ? 0.95 : 0.85,
      });
    }

    for (const industry of INDUSTRIES) {
      entries.push({
        url: `${prefix}/industries/${industry.slug}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: industry.slug === 'hydrogen-ccus' ? 0.85 : 0.7,
      });
    }

    // Include parametric attribute combos for en (and top combos for de/es/ar)
    const comboSlice = locale === 'en' ? combos : combos.slice(0, 48);
    for (const combo of comboSlice) {
      entries.push({
        url: `${prefix}/products/${combo.category}/${combo.attribute}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.6,
      });
    }
  }

  return entries;
}
