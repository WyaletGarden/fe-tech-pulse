import type { PostsResponse } from "@/types/post";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_POSTS_API_URL ?? "https://dummyjson.com"
).replace(/\/+$/, "");

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { cache: "force-cache" });

  if (!response.ok) {
    throw new Error(
      `Posts API request failed (${response.status} ${response.statusText}): ${url}`
    );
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
