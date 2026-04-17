interface LocalBusinessProps {
  type: 'LocalBusiness';
}

interface ArticleProps {
  type: 'Article';
  title: string;
  datePublished: string;
  description: string;
  url: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQPageProps {
  type: 'FAQPage';
  items: FAQItem[];
}

type StructuredDataProps = LocalBusinessProps | ArticleProps | FAQPageProps;

export default function StructuredData(props: StructuredDataProps) {
  let schema: Record<string, unknown> = {};

  if (props.type === 'LocalBusiness') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: '워시온 (크린솔루션)',
      alternateName: '크린솔루션',
      description: '반도체 산업용 방진복 초순수 세탁 전문. 일 30톤 RO정수 설비로 불순물 99.999% 제거. 수거·배송·수선·전사 통합 서비스.',
      url: 'https://washon.co.kr',
      telephone: '010-6722-6744',
      serviceType: ['방진복세탁', '제전복세탁', '무진복세탁', '위생복세탁', '초순수세탁'],
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      sameAs: ['https://washon.co.kr'],
    };
  }

  if (props.type === 'Article') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: props.title,
      description: props.description,
      url: props.url,
      datePublished: props.datePublished,
      author: {
        '@type': 'Organization',
        name: '워시온 (크린솔루션)',
        url: 'https://washon.co.kr',
      },
      publisher: {
        '@type': 'Organization',
        name: '워시온 (크린솔루션)',
        url: 'https://washon.co.kr',
      },
    };
  }

  if (props.type === 'FAQPage') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: props.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
