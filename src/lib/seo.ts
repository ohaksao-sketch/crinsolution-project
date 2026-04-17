import type { Metadata } from 'next';

const BASE_URL = 'https://washon.co.kr';
const SITE_NAME = '워시온 (크린솔루션)';

export function generateMetadata(options: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const { title, description, path = '/', keywords = [] } = options;
  const url = `${BASE_URL}${path}`;

  return {
    title,
    description,
    keywords: [
      '방진복세탁',
      '제전복세탁',
      '무진복세탁',
      '초순수세탁',
      'RO수세탁',
      '산업용세탁',
      '워시온',
      '크린솔루션',
      ...keywords,
    ],
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'ko_KR',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    alternates: {
      canonical: url,
    },
  };
}
