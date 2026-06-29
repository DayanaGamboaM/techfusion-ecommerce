import { Metadata } from 'next';
import { SITE } from '@/constants/site.constants';

interface GenerateMetadataProps {
  title?:       string;
  description?: string;
  image?:       string;
  path?:        string;
}

export function generateMetadata({
  title,
  description,
  image,
  path = '',
}: GenerateMetadataProps): Metadata {
  const fullTitle       = title ? `${title} | ${SITE.name}` : SITE.name;
  const fullDescription = description ?? SITE.description;
  const fullUrl         = `${SITE.url}${path}`;
  const fullImage       = image ?? SITE.logo;

  return {
    title:       fullTitle,
    description: fullDescription,
    openGraph: {
      title:       fullTitle,
      description: fullDescription,
      url:         fullUrl,
      siteName:    SITE.name,
      images:      [{ url: fullImage }],
      type:        'website',
    },
    twitter: {
      card:        'summary_large_image',
      title:       fullTitle,
      description: fullDescription,
      images:      [fullImage],
    },
  };
}