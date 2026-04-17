import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getAllPostSlugs, getPostBySlug } from '@/lib/posts';
import StructuredData from '@/components/StructuredData';
import RelatedPosts from '@/components/RelatedPosts';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  if (slugs.length === 0) {
    return [{ slug: '__placeholder__' }];
  }
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.summary,
      url: `https://washon.co.kr/blog/${slug}/`,
      type: 'article',
      publishedTime: post.date,
    },
    alternates: { canonical: `https://washon.co.kr/blog/${slug}/` },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <StructuredData
        type="Article"
        title={post.title}
        datePublished={post.date}
        description={post.summary}
        url={`https://washon.co.kr/blog/${slug}/`}
      />

      <article className="max-w-3xl mx-auto px-4 py-12">
        <Link
          href="/blog/"
          className="inline-flex items-center text-blue-700 font-bold mb-8 hover:underline text-sm"
        >
          ← 블로그 목록
        </Link>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
          {/* 글 헤더 */}
          <header className="p-8 md:p-12 border-b border-gray-100 bg-gradient-to-br from-blue-50 to-white">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-black">
                {post.category || '전문 정보'}
              </span>
              <time className="text-sm text-gray-400">{post.date}</time>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-5">
              {post.title}
            </h1>
            {post.summary && (
              <p className="text-lg text-gray-600 leading-relaxed">{post.summary}</p>
            )}
            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-5">
                {post.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* 글 본문 */}
          <div className="p-8 md:p-12 prose prose-lg prose-blue max-w-none prose-headings:font-black prose-headings:text-gray-900 prose-a:text-blue-700 prose-strong:text-gray-900">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
          </div>
        </div>

        {/* 관련 글 */}
        <RelatedPosts currentSlug={post.slug} currentTags={post.tags} />

        {/* CTA */}
        <div className="mt-12 bg-blue-700 text-white rounded-2xl p-8 text-center">
          <h3 className="text-xl font-black mb-2">방진복 세탁 문의</h3>
          <p className="text-blue-200 text-sm mb-5">전문 상담을 통해 최적의 세탁 플랜을 제안해 드립니다.</p>
          <a
            href="tel:01067226744"
            className="inline-block bg-white text-blue-900 font-black px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors"
          >
            📞 010-6722-6744
          </a>
        </div>
      </article>
    </div>
  );
}
