import Link from "next/link";
import type { Post } from "@/types/post";
import Badge from "@/components/ui/Badge";
import BookmarkButton from "@/components/features/BookmarkButton";
import Icon from "@/components/ui/Icon";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const excerpt =
    post.body.length > 150
      ? `${post.body.slice(0, 150)}...`
      : post.body;

  return (
    <article className="flex h-full flex-col justify-between gap-space-md rounded-card border border-outline-variant bg-surface-container-lowest p-space-lg transition-colors duration-150 hover:border-outline">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-space-xs">
          {post.tags.map((tag) => (
            <Badge key={tag}>
              {tag}
            </Badge>
          ))}
        </div>

        <BookmarkButton post={post} />
      </div>

      <Link href={`/post/${post.id}`}>
        <h2 className="text-headline-sm text-on-surface transition-colors hover:text-primary">
          {post.title}
        </h2>
      </Link>

      <p className="line-clamp-2 text-body-sm text-on-surface-variant">
        {excerpt}
      </p>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-space-sm border-t border-outline-variant pt-space-md">
        <div className="flex gap-space-md text-label-sm tabular-nums text-on-surface-variant">
          <span className="inline-flex items-center gap-1">
            <Icon name="eye" className="h-4 w-4" /> {post.views} views
          </span>
          <span className="inline-flex items-center gap-1">
            <Icon name="thumbUp" className="h-4 w-4" /> {post.reactions.likes} likes
          </span>
        </div>

        <Link
          href={`/post/${post.id}`}
          className="rounded-sm px-1 text-label-md text-primary transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Read more →
        </Link>
      </div>
    </article>
  );
}
