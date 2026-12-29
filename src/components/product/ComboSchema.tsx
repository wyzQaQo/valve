import { SITE_CONTACT } from '@/data/valves';

interface ComboSchemaProps {
  data: Record<string, unknown>;
  locale: string;
  category: string;
  attribute: string;
  image?: string;
}

export function ComboSchema({
  data,
  locale,
  category,
  attribute,
  image = SITE_CONTACT.ogImage,
}: ComboSchemaProps) {
  const fullUrl = `${SITE_CONTACT.url}/${locale}/products/${category}/${attribute}`;
  const fullImage = image.startsWith('http') ? image : `${SITE_CONTACT.url}${image}`;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          ...data,
          url: fullUrl,
          image: [fullImage],
        }),
      }}
    />
  );
}
