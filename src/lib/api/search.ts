import type { Post } from "@/types/post";
import {
  fetchValidatedJson,
  PostsApiError,
} from "./post-fetch.ts";
import { isPostsResponse } from "./post-validation.ts";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_POSTS_API_URL ?? "https://dummyjson.com"
).replace(/\/+$/, "");

export class SearchApiError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "SearchApiError";
  }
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

  try {
    const response = await fetchValidatedJson(
      url,
      isPostsResponse,
      { cache: "no-store", signal }
    );
    return response.posts;
  } catch (error) {
    if (signal?.aborted) {
      throw error;
    }

    if (error instanceof PostsApiError) {
      throw new SearchApiError(error.message, { cause: error });
    }

    throw new SearchApiError("Search request failed.", { cause: error });
  }
}
