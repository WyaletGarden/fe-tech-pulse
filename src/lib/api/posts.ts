import type { Post, PostsResponse } from "@/types/post";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_POSTS_API_URL ?? "https://dummyjson.com"
).replace(/\/+$/, "");

export class PostsApiError extends Error {
  constructor(
    public readonly status: number,
    statusText: string,
    url: string
  ) {
    super(`Posts API request failed (${status} ${statusText}): ${url}`);
    this.name = "PostsApiError";
  }
}

async function fetchJson<T>(
  url: string,
  options: RequestInit = { cache: "force-cache" }
): Promise<T> {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new PostsApiError(response.status, response.statusText, url);
  }

  return response.json() as Promise<T>;
}

export function getTags(): Promise<string[]> {
  return fetchJson<string[]>(`${API_BASE_URL}/posts/tag-list`);
}

export function getFeaturedPosts(): Promise<PostsResponse> {
  const query = new URLSearchParams({
    limit: "6",
    sortBy: "views",
    order: "desc",
  });

  return fetchJson<PostsResponse>(`${API_BASE_URL}/posts?${query}`);
}

export async function getPostById(id: number): Promise<Post | null> {
  try {
    return await fetchJson<Post>(
      `${API_BASE_URL}/posts/${id}`,
      { next: { revalidate: 30 } }
    );
  } catch (error) {
    if (error instanceof PostsApiError && error.status === 404) {
      return null;
    }

    throw error;
  }
}
