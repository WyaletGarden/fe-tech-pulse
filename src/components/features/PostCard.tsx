import Link from "next/link";
import type { Post } from "@/types/post";
import Badge from "@/components/ui/Badge";
import BookmarkButton from "@/components/features/BookmarkButton";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const excerpt =
    post.body.length > 150
      ? `${post.body.slice(0, 150)}...`
      : post.body;

  return (
    <article className="flex h-full flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="info">
              {tag}
            </Badge>
          ))}
        </div>

        <BookmarkButton post={post} />
      </div>

      <Link href={`/post/${post.id}`}>
        <h2 className="text-xl font-semibold text-gray-900 hover:text-blue-600">
          {post.title}
        </h2>
      </Link>

      <p className="line-clamp-2 leading-relaxed text-gray-600">
        {excerpt}
      </p>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
        <div className="flex gap-4 text-sm text-gray-500">
          <span>{post.views} views</span>

          <span>{post.reactions.likes} likes</span>
        </div>

        <Link
          href={`/post/${post.id}`}
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          Read more →
        </Link>
      </div>
    </article>
  );
}
