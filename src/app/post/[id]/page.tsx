import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/ui/Badge";
import BookmarkButton from "@/components/features/BookmarkButton";
import { getPostById } from "@/lib/api/posts";
import Icon from "@/components/ui/Icon";

export const dynamic = "force-static";
export const dynamicParams = true;
export const revalidate = 30;

interface PostDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export function generateStaticParams() {
  return [1, 2, 3, 4, 5].map((id) => ({
    id: String(id),
  }));
}

export default async function PostPage({ params }: PostDetailPageProps) {
  const { id } = await params;

  if (!/^[1-9]\d*$/.test(id)) {
    notFound();
  }

  const postId = Number(id);
  if (!Number.isSafeInteger(postId)) {
    notFound();
  }

  const post = await getPostById(postId);
  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto w-full max-w-3xl rounded-card border border-outline-variant bg-surface-container-lowest p-space-md sm:p-space-xl">
      <header className="mb-space-lg">
        <div className="mb-space-xl flex flex-wrap items-center justify-between gap-space-md">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-space-xs rounded-button px-space-sm text-label-md text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Icon name="arrowLeft" className="h-[18px] w-[18px]" />
            Back to Home
          </Link>
          <BookmarkButton post={post} size="lg" />
        </div>

        <div className="flex flex-wrap items-center gap-space-sm">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="info">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="mt-space-lg text-headline-lg-mobile text-on-surface sm:text-headline-lg">
          {post.title}
        </h1>

        <dl className="mt-space-lg flex flex-wrap gap-x-space-lg gap-y-space-sm border-t border-outline-variant pt-space-md text-label-md text-on-surface-variant">
          <div className="flex gap-1.5">
            <dt className="font-semibold text-on-surface">Author</dt>
            <dd>#{post.userId}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-semibold text-on-surface">Views</dt>
            <dd className="inline-flex items-center gap-1">
              <Icon name="eye" className="h-4 w-4" />
              {post.views.toLocaleString()}
            </dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-semibold text-on-surface">Likes</dt>
            <dd className="inline-flex items-center gap-1">
              <Icon name="thumbUp" className="h-4 w-4" />
              {post.reactions.likes.toLocaleString()}
            </dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-semibold text-on-surface">Dislikes</dt>
            <dd className="inline-flex items-center gap-1">
              <Icon name="thumbDown" className="h-4 w-4" />
              {post.reactions.dislikes.toLocaleString()}
            </dd>
          </div>
        </dl>
      </header>

      <section aria-label="Article content" className="mx-auto max-w-prose border-t border-outline-variant pt-space-lg">
        <p className="whitespace-pre-wrap break-words text-body-lg text-on-surface">
          {post.body}
        </p>
      </section>
    </article>
  );
}
