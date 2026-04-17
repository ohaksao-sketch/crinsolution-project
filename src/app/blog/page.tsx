import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllPosts } from '@/lib/posts';

export const metadata: Metadata = {
  title: '블로그 — 방진복·클린룸 세탁 전문 정보',
  description:
    '방진복 세탁 방법, 제전복 관리 요령, 초순수 세탁 원리 등 클린룸 의복 관리에 관한 전문 정보를 제공합니다.',
  alternates: { canonical: 'https://washon.co.kr/blog/' },
};

export default function BlogListPage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* 헤더 */}
      <header className="bg-blue-700 text-white py-16 px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-black mb-3">워시온 전문 블로그</h1>
        <p className="text-blue-200 text-lg">
          방진복·제전복·무진복 세탁 전문 정보와 클린룸 의복 관리 가이드
        </p>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        {posts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <p className="text-gray-400 font-medium text-lg">아직 게시된 글이 없습니다.</p>
            <p className="text-gray-400 text-sm mt-2">곧 전문 블로그 글이 업로드될 예정입니다.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <Link href={`/blog/${post.slug}/`} key={post.slug} className="block group">
                <article className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 hover:shadow-lg hover:border-blue-300 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">
                      {post.category || '전문 정보'}
                    </span>
                    <time className="text-sm text-gray-400 font-medium">{post.date}</time>
                  </div>
                  <h2 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-blue-700 transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-5 line-clamp-3">
                    {post.summary}
                  </p>
                  {post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-5">
                      {post.tags.map((tag) => (
                        <span key={tag} className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center text-blue-700 font-bold text-sm">
                    계속 읽기
                    <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
