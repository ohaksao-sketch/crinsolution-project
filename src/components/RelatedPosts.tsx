import Link from 'next/link';
import { getAllPosts, type PostSummary } from '@/lib/posts';

interface RelatedPostsProps {
  currentSlug: string;
  currentTags: string[];
  limit?: number;
}

export default function RelatedPosts({
  currentSlug,
  currentTags,
  limit = 3,
}: RelatedPostsProps) {
  const allPosts = getAllPosts();

  const related = allPosts
    .filter((p) => p.slug !== currentSlug)
    .map((p) => ({
      ...p,
      score: p.tags.filter((t) => currentTags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score || a.date < b.date ? 1 : -1)
    .slice(0, limit);

  if (related.length === 0) return null;

  return (
    <section className="mt-12 pt-8 border-t border-gray-200">
      <h3 className="text-xl font-black text-gray-900 mb-6">관련 글</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {related.map((post: PostSummary & { score: number }) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}/`}
            className="block group bg-white rounded-xl border border-gray-200 p-5 hover:border-blue-300 hover:shadow-md transition-all"
          >
            <time className="text-xs text-gray-400">{post.date}</time>
            <h4 className="mt-2 font-bold text-gray-800 text-sm leading-snug group-hover:text-blue-700 line-clamp-2">
              {post.title}
            </h4>
            <p className="mt-2 text-xs text-gray-500 line-clamp-2">{post.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
