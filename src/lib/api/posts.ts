import type { Post, PostsResponse } from "@/types/post";
import {
  fetchValidatedJson,
  PostsApiError,
} from "./post-fetch.ts";
import {
  isPost,
  isPostsResponse,
  isTagsResponse,
} from "./post-validation.ts";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_POSTS_API_URL ?? "https://dummyjson.com"
).replace(/\/+$/, "");

function fetchJson<T>(
  url: string,
  validate: (value: unknown) => value is T,
  options: RequestInit = { cache: "force-cache" }
): Promise<T> {
  return fetchValidatedJson(url, validate, options);
}

export function getTags(): Promise<string[]> {
  return fetchJson(`${API_BASE_URL}/posts/tag-list`, isTagsResponse);
}

export function getFeaturedPosts(): Promise<PostsResponse> {
  const query = new URLSearchParams({
    limit: "6",
    sortBy: "views",
    order: "desc",
  });

  return fetchJson(
    `${API_BASE_URL}/posts?${query}`,
    isPostsResponse
  );
}

export async function getPostById(id: number): Promise<Post | null> {
  try {
    return await fetchJson(
      `${API_BASE_URL}/posts/${id}`,
      isPost,
      { next: { revalidate: 30 } }
    );
  } catch (error) {
    if (
      error instanceof PostsApiError &&
      error.kind === "http" &&
      error.status === 404
    ) {
      return null;
    }

    throw error;
  }
}

export { PostsApiError };
