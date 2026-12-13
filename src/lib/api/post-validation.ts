import type { Post, PostsResponse } from "@/types/post";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

export function isPost(value: unknown): value is Post {
  if (!isRecord(value) || !isRecord(value.reactions)) {
    return false;
  }

  return (
    isPositiveInteger(value.id) &&
    typeof value.title === "string" &&
    typeof value.body === "string" &&
    Array.isArray(value.tags) &&
    value.tags.every((tag: unknown) => typeof tag === "string") &&
    isNonNegativeInteger(value.reactions.likes) &&
    isNonNegativeInteger(value.reactions.dislikes) &&
    isNonNegativeInteger(value.views) &&
    isPositiveInteger(value.userId)
  );
}

export function isPostsResponse(value: unknown): value is PostsResponse {
  return (
    isRecord(value) &&
    Array.isArray(value.posts) &&
    value.posts.every(isPost) &&
    isNonNegativeInteger(value.total) &&
    isNonNegativeInteger(value.skip) &&
    isNonNegativeInteger(value.limit)
  );
}

export function isTagsResponse(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((tag: unknown) => typeof tag === "string");
}
