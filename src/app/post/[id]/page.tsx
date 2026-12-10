import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/ui/Badge";
import BookmarkButton from "@/components/features/BookmarkButton";
import { getPostById } from "@/lib/api/posts";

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
    <article className="mx-auto w-full max-w-4xl">
      <header>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span aria-hidden="true" className="mr-2">←</span>
            Back to Home
          </Link>
          <BookmarkButton post={post} size="lg" />
        </div>

        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="info">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
          {post.title}
        </h1>

        <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-b border-slate-200 pb-6 text-sm text-slate-600">
          <div className="flex gap-1.5">
            <dt className="font-medium text-slate-900">Author</dt>
            <dd>#{post.userId}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-medium text-slate-900">Views</dt>
            <dd>{post.views.toLocaleString()}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-medium text-slate-900">Likes</dt>
            <dd>{post.reactions.likes.toLocaleString()}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-medium text-slate-900">Dislikes</dt>
            <dd>{post.reactions.dislikes.toLocaleString()}</dd>
          </div>
        </dl>
      </header>

      <section aria-label="Article content" className="mx-auto mt-8 max-w-prose">
        <p className="whitespace-pre-wrap break-words text-base leading-8 text-slate-700 sm:text-lg sm:leading-9">
          {post.body}
        </p>
      </section>
    </article>
  );
}
