import assert from "node:assert/strict";
import test, { afterEach } from "node:test";

import { getFeaturedPosts, getPostById, getTags } from "../src/lib/api/posts.ts";
import { fetchValidatedJson, PostsApiError } from "../src/lib/api/post-fetch.ts";
import { isPost, isPostsResponse, isTagsResponse } from "../src/lib/api/post-validation.ts";
import { SearchApiError, searchPosts } from "../src/lib/api/search.ts";

const originalFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = originalFetch; });

function makePost(overrides = {}) {
  return { id: 1, title: "A valid article", body: "Article body", tags: ["technology"], reactions: { likes: 10, dislikes: 1 }, views: 100, userId: 2, ...overrides };
}
function makeResponse(value, status = 200) {
  return new Response(JSON.stringify(value), { status, headers: { "content-type": "application/json" } });
}

test("Post validator accepts a complete API Post", () => assert.equal(isPost(makePost()), true));
test("Post validator rejects missing and invalid required fields", () => {
  const invalidPosts = [
    { ...makePost(), id: 0 }, { ...makePost(), title: 4 }, { ...makePost(), body: null },
    { ...makePost(), tags: ["tech", 3] }, { ...makePost(), reactions: { likes: 1 } },
    { ...makePost(), reactions: { likes: -1, dislikes: 0 } },
    { ...makePost(), views: Number.NaN }, { ...makePost(), userId: 0 },
  ];
  for (const post of invalidPosts) assert.equal(isPost(post), false);
});
test("PostsResponse validator accepts valid empty and populated responses", () => {
  assert.equal(isPostsResponse({ posts: [], total: 0, skip: 0, limit: 0 }), true);
  assert.equal(isPostsResponse({ posts: [makePost()], total: 1, skip: 0, limit: 10 }), true);
});
test("PostsResponse validator rejects malformed collection and metadata", () => {
  assert.equal(isPostsResponse([]), false);
  assert.equal(isPostsResponse({ posts: {}, total: 0, skip: 0, limit: 0 }), false);
  assert.equal(isPostsResponse({ posts: [makePost()], total: -1, skip: 0, limit: 1 }), false);
  assert.equal(isPostsResponse({ posts: [makePost()], total: 1, skip: "0", limit: 1 }), false);
  assert.equal(isPostsResponse({ posts: [null], total: 1, skip: 0, limit: 1 }), false);
});
test("Tags validator accepts only lists of strings, including an empty list", () => {
  assert.equal(isTagsResponse([]), true);
  assert.equal(isTagsResponse(["technology", "science"]), true);
  assert.equal(isTagsResponse(["technology", null]), false);
  assert.equal(isTagsResponse({ tags: [] }), false);
});
test("fetchValidatedJson forwards options and returns validated JSON", async () => {
  let request;
  globalThis.fetch = async (url, options) => { request = { url, options }; return makeResponse(["technology"]); };
  assert.deepEqual(await fetchValidatedJson("https://example.test/tags", isTagsResponse, { cache: "force-cache" }), ["technology"]);
  assert.equal(request.url, "https://example.test/tags");
  assert.equal(request.options.cache, "force-cache");
});
test("fetchValidatedJson distinguishes HTTP, JSON, schema, and network errors", async (context) => {
  const cases = [
    { name: "HTTP 503", fetch: async () => new Response("", { status: 503 }), kind: "http", status: 503 },
    { name: "invalid JSON", fetch: async () => new Response("{", { status: 200 }), kind: "invalid-json" },
    { name: "invalid schema", fetch: async () => makeResponse({ posts: [] }), kind: "invalid-response" },
    { name: "network failure", fetch: async () => { throw new Error("offline"); }, kind: "network" },
  ];
  for (const scenario of cases) await context.test(scenario.name, async () => {
    globalThis.fetch = scenario.fetch;
    await assert.rejects(fetchValidatedJson("https://example.test/data", isPostsResponse, { cache: "no-store" }), (error) => {
      assert.ok(error instanceof PostsApiError);
      assert.equal(error.kind, scenario.kind);
      if (scenario.status !== undefined) assert.equal(error.status, scenario.status);
      return true;
    });
  });
});
test("getTags validates endpoint payload instead of trusting its type", async () => {
  globalThis.fetch = async () => makeResponse(["technology", "science"]);
  assert.deepEqual(await getTags(), ["technology", "science"]);
  globalThis.fetch = async () => makeResponse(["technology", 2]);
  await assert.rejects(getTags(), (error) => error instanceof PostsApiError && error.kind === "invalid-response");
});
test("getFeaturedPosts retains its sorting query and force-cache", async () => {
  let request;
  globalThis.fetch = async (url, options) => { request = { url: new URL(url), options }; return makeResponse({ posts: [], total: 0, skip: 0, limit: 6 }); };
  assert.deepEqual(await getFeaturedPosts(), { posts: [], total: 0, skip: 0, limit: 6 });
  assert.equal(request.url.pathname, "/posts");
  assert.equal(request.url.searchParams.get("limit"), "6");
  assert.equal(request.url.searchParams.get("sortBy"), "views");
  assert.equal(request.url.searchParams.get("order"), "desc");
  assert.equal(request.options.cache, "force-cache");
});
test("getPostById maps only HTTP 404 to null", async () => {
  globalThis.fetch = async () => new Response("not found", { status: 404 });
  assert.equal(await getPostById(404), null);
  globalThis.fetch = async () => new Response("upstream error", { status: 503 });
  await assert.rejects(getPostById(1), (error) => error instanceof PostsApiError && error.status === 503);
  globalThis.fetch = async () => new Response("{", { status: 200 });
  await assert.rejects(getPostById(1), (error) => error instanceof PostsApiError && error.kind === "invalid-json");
});
test("getPostById validates data and keeps ISR revalidation at 30 seconds", async () => {
  let request;
  globalThis.fetch = async (url, options) => { request = { url, options }; return makeResponse(makePost()); };
  assert.deepEqual(await getPostById(1), makePost());
  assert.deepEqual(request.options.next, { revalidate: 30 });
  globalThis.fetch = async () => makeResponse({ id: 1 });
  await assert.rejects(getPostById(1), (error) => error instanceof PostsApiError && error.kind === "invalid-response");
});
test("searchPosts does not fetch an empty keyword", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls += 1; return makeResponse({ posts: [], total: 0, skip: 0, limit: 0 }); };
  assert.deepEqual(await searchPosts("   "), []);
  assert.equal(calls, 0);
});
test("searchPosts encodes query and preserves no-store and AbortSignal", async () => {
  const controller = new AbortController();
  let request;
  globalThis.fetch = async (url, options) => { request = { url: new URL(url), options }; return makeResponse({ posts: [makePost()], total: 1, skip: 0, limit: 10 }); };
  assert.equal((await searchPosts(" café & tea+? ", controller.signal)).length, 1);
  assert.equal(request.url.pathname, "/posts/search");
  assert.equal(request.url.searchParams.get("q"), "café & tea+?");
  assert.equal(request.options.cache, "no-store");
  assert.equal(request.options.signal, controller.signal);
});
test("searchPosts rejects malformed response instead of returning an empty list", async () => {
  globalThis.fetch = async () => makeResponse({ posts: [{ id: 1 }], total: 1, skip: 0, limit: 1 });
  await assert.rejects(searchPosts("technology"), (error) => error instanceof SearchApiError);
});
