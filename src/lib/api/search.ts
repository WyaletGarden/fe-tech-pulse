import type { Post, PostsResponse } from "@/types/post";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_POSTS_API_URL ?? "https://dummyjson.com"
).replace(/\/+$/, "");

export class SearchApiError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "SearchApiError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function isPost(value: unknown): value is Post {
  if (!isRecord(value) || !isRecord(value.reactions)) {
    return false;
  }

  return (
    typeof value.id === "number" && Number.isSafeInteger(value.id) && value.id > 0 &&
    typeof value.title === "string" &&
    typeof value.body === "string" &&
    Array.isArray(value.tags) && value.tags.every((tag: unknown) => typeof tag === "string") &&
    isNonNegativeInteger(value.reactions.likes) &&
    isNonNegativeInteger(value.reactions.dislikes) &&
    isNonNegativeInteger(value.views) &&
    typeof value.userId === "number" && Number.isSafeInteger(value.userId) && value.userId > 0
  );
}

function isPostsResponse(value: unknown): value is PostsResponse {
  return (
    isRecord(value) &&
    Array.isArray(value.posts) &&
    value.posts.every(isPost) &&
    isNonNegativeInteger(value.total) &&
    isNonNegativeInteger(value.skip) &&
    isNonNegativeInteger(value.limit)
  );
}

export async function searchPosts(
  keyword: string,
  signal?: AbortSignal
): Promise<Post[]> {
  const trimmedKeyword = keyword.trim();
  if (!trimmedKeyword) {
    return [];
  }

  const params = new URLSearchParams({ q: trimmedKeyword });
  const url = `${API_BASE_URL}/posts/search?${params.toString()}`;

  let response: Response;
  try {
    response = await fetch(url, { cache: "no-store", signal });
  } catch (error) {
    if (signal?.aborted) {
      throw error;
    }
    throw new SearchApiError("Search request failed.", { cause: error });
  }

  if (!response.ok) {
    throw new SearchApiError(`Search request failed (${response.status}).`);
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch (error) {
    throw new SearchApiError("Search API returned invalid JSON.", { cause: error });
  }

  if (!isPostsResponse(data)) {
    throw new SearchApiError("Search API returned an invalid response.");
  }

  return data.posts;
}
