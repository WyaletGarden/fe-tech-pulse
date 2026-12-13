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
      <p role="status" className="mb-4 text-sm text-gray-600">
        Searching articles…
      </p>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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

  if (state.status === "loading") {
    return <LoadingResults />;
  }

  if (state.status === "error") {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-900"
      >
        <p className="font-semibold">We couldn’t search articles right now.</p>
        <p className="mt-1 text-sm text-red-800">
          Check your connection and try again.
        </p>
        <button
          type="button"
          onClick={() => {
            setState({ status: "loading" });
            setAttempt((current) => current + 1);
          }}
          className="mt-4 rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-800 hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        >
          Try again
        </button>
      </div>
    );
  }

  if (state.posts.length === 0) {
    return (
      <p
        role="status"
        className="rounded-xl border border-gray-200 bg-white px-6 py-10 text-center text-gray-600"
      >
        Không tìm thấy bài viết nào phù hợp với từ khóa &apos;{keyword}&apos;.
      </p>
    );
  }

  return (
    <section aria-label="Search results">
      <p role="status" className="mb-5 text-sm text-gray-600">
        Found {state.posts.length} {state.posts.length === 1 ? "article" : "articles"}.
      </p>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {state.posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
