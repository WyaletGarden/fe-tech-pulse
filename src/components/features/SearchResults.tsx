"use client";

import { useEffect, useState } from "react";
import PostCard from "@/components/features/PostCard";
import SkeletonCard from "@/components/ui/SkeletonCard";
import { searchPosts } from "@/lib/api/search";
import type { Post } from "@/types/post";

 type SearchState =
  | { status: "loading" }
  | { status: "success"; posts: Post[] }
  | { status: "error" };

interface SearchResultsProps {
  keyword: string;
}

function LoadingResults() {
  return (
    <div aria-busy="true">
      <p role="status" className="mb-space-md text-body-sm text-on-surface-variant">
        Searching articles…
      </p>
      <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    </div>
  );
}

export default function SearchResults({ keyword }: SearchResultsProps) {
  const [state, setState] = useState<SearchState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadResults() {
      try {
        const posts = await searchPosts(keyword, controller.signal);
        if (!controller.signal.aborted) {
          setState({ status: "success", posts });
        }
      } catch {
        if (!controller.signal.aborted) {
          setState({ status: "error" });
        }
      }
    }

    void loadResults();
    return () => controller.abort();
  }, [keyword, attempt]);

  if (state.status === "loading") return <LoadingResults />;

  if (state.status === "error") {
    return (
      <div
        role="alert"
        className="rounded-card border border-error-container bg-surface-container-lowest p-space-lg text-on-error-container"
      >
        <p className="text-title-md">We couldn’t search articles right now.</p>
        <p className="mt-space-xs text-body-sm">
          Check your connection and try again.
        </p>
        <button
          type="button"
          onClick={() => {
            setState({ status: "loading" });
            setAttempt((current) => current + 1);
          }}
          className="mt-space-md inline-flex min-h-10 items-center justify-center rounded-button bg-primary-container px-space-md text-label-md font-semibold text-on-primary transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Try again
        </button>
      </div>
    );
  }

  if (state.posts.length === 0) {
    return (
      <div className="rounded-card border border-outline-variant bg-surface-container-lowest px-space-lg py-10 text-center">
        <p role="status" className="text-body-md text-on-surface-variant">
          Không tìm thấy bài viết nào phù hợp với từ khóa &apos;{keyword}&apos;.
        </p>
      </div>
    );
  }

  return (
    <section aria-label="Search results">
      <p role="status" className="mb-space-md text-body-sm text-on-surface-variant">
        Showing {state.posts.length} {state.posts.length === 1 ? "article" : "articles"} for “{keyword}”
      </p>
      <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
        {state.posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}