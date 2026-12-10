import PostCard from "@/components/features/PostCard";
import HeroBanner from "@/components/features/HeroBanner";
import TagBar from "@/components/features/TagBar";
import { getTags, getFeaturedPosts } from "@/lib/api/posts";

export const dynamic = "force-static";

export default async function HomePage() {
  const [tags, postsResponse] = await Promise.all([
    getTags(),
    getFeaturedPosts(),
  ]);

  const posts = postsResponse.posts;

  return (
    <div className="space-y-12 sm:space-y-16">
      <HeroBanner />

      <TagBar tags={tags} />

      <section aria-labelledby="featured-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
              Selected for you
            </p>
            <h2
              id="featured-heading"
              className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
            >
              Featured stories
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              The ideas and developments making an impact across technology.
            </p>
          </div>
          {posts.length > 0 && (
            <p className="text-sm font-medium text-slate-500">
              {posts.length} {posts.length === 1 ? "story" : "stories"}
            </p>
          )}
        </div>

        {posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <h3 className="text-lg font-semibold text-slate-900">
              No featured stories yet
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Check back soon for the latest technology stories.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
