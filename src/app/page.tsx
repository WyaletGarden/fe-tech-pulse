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
    <div className="space-y-space-sm">
      <HeroBanner />

      <TagBar tags={tags} />

      <section aria-labelledby="featured-heading">
        <div className="mb-space-lg flex flex-wrap items-end justify-between gap-space-md">
          <div>
            <p className="text-label-sm font-semibold uppercase text-primary">
              Selected for you
            </p>
            <h2
              id="featured-heading"
              className="mt-space-xs text-headline-sm text-on-surface"
            >
              Featured stories
            </h2>
            <p className="mt-space-xs max-w-2xl text-body-sm text-on-surface-variant">
              The ideas and developments making an impact across technology.
            </p>
          </div>
          {posts.length > 0 && (
            <p className="text-label-sm text-on-surface-variant">
              {posts.length} {posts.length === 1 ? "story" : "stories"}
            </p>
          )}
        </div>

        {posts.length === 0 ? (
          <div className="rounded-card border border-outline-variant bg-surface-container-lowest px-space-lg py-12 text-center">
            <h3 className="text-headline-sm text-on-surface">
              No featured stories yet
            </h3>
            <p className="mt-space-xs text-body-sm text-on-surface-variant">
              Check back soon for the latest technology stories.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
