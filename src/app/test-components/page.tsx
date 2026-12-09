import PostCard from "@/components/features/PostCard";
import type { Post } from "@/types/post";

const testPosts: Post[] = [
  {
    id: 1,
    title: "Understanding Next.js Rendering",
    body: "Explore the differences between SSG, SSR, ISR and CSR when developing modern web applications with Next.js.",
    tags: ["technology", "development"],
    reactions: {
      likes: 120,
      dislikes: 5,
    },
    views: 350,
    userId: 1,
  },
  {
    id: 2,
    title: "Getting Started with TypeScript",
    body: "Learn how TypeScript helps developers create safer and more maintainable applications.",
    tags: ["programming", "typescript"],
    reactions: {
      likes: 98,
      dislikes: 3,
    },
    views: 240,
    userId: 2,
  },
  {
    id: 3,
    title: "Building Modern User Interfaces",
    body: "Discover how reusable components and Tailwind CSS improve the frontend development workflow.",
    tags: ["frontend", "design"],
    reactions: {
      likes: 85,
      dislikes: 2,
    },
    views: 180,
    userId: 3,
  },
];

export default function TestComponentsPage() {
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">
        Shared Components Test
      </h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
