import assert from "node:assert/strict";
import test from "node:test";

import {
  LEGACY_READING_LIST_STORAGE_KEY,
  loadReadingList,
  parseStoredBookmarks,
  READING_LIST_STORAGE_KEY,
  resetStoredReadingList,
} from "../src/lib/reading-list-storage.ts";

function makePost(id = 1, overrides = {}) {
  return { id, title: `Article ${id}`, body: "Article body", tags: ["tech"], reactions: { likes: 2, dislikes: 0 }, views: 10, userId: 3, ...overrides };
}
function encoded(value) { return JSON.stringify(value); }
function createStorage(entries = {}, failures = {}) {
  const values = new Map(Object.entries(entries));
  const operations = [];
  const storage = {
    values,
    operations,
    getItem(key) {
      operations.push(["getItem", key]);
      if (failures.getItem === key || failures.getItem === true) throw new Error("read failed");
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      operations.push(["setItem", key, value]);
      if (failures.setItem === key || failures.setItem === true) throw new Error("write failed");
      values.set(key, value);
    },
    removeItem(key) {
      operations.push(["removeItem", key]);
      if (failures.removeItem === key || failures.removeItem === true) throw new Error("remove failed");
      values.delete(key);
    },
  };
  return storage;
}

test("parser distinguishes a missing key from a valid empty list", () => {
  assert.deepEqual(parseStoredBookmarks(null), { kind: "missing" });
  assert.deepEqual(parseStoredBookmarks("[]"), { kind: "valid", bookmarks: [], discardedItems: 0 });
});
test("parser preserves valid posts, removes invalid items, and deduplicates IDs", () => {
  const first = makePost(1);
  const parsed = parseStoredBookmarks(encoded([first, { id: -1 }, first, makePost(2)]));
  assert.equal(parsed.kind, "valid");
  if (parsed.kind !== "valid") return;
  assert.deepEqual(parsed.bookmarks, [first, makePost(2)]);
  assert.equal(parsed.discardedItems, 2);
});
test("parser distinguishes malformed JSON, wrong top-level shape, and all-invalid arrays", () => {
  assert.deepEqual(parseStoredBookmarks("{"), { kind: "corrupt", reason: "invalid-json" });
  assert.deepEqual(parseStoredBookmarks('{"posts":[]}'), { kind: "corrupt", reason: "invalid-shape" });
  assert.deepEqual(parseStoredBookmarks(encoded([{ id: -1 }])), { kind: "corrupt", reason: "no-valid-items" });
});
test("missing keys leave an empty list available for persistence", () => {
  const storage = createStorage();
  const result = loadReadingList(storage);
  assert.deepEqual(result, { bookmarks: [], persistenceStatus: "available", canPersist: true });
  assert.equal(storage.operations.some(([operation]) => operation === "setItem"), false);
});
test("valid current key wins over valid legacy data, including authoritative empty", () => {
  const current = makePost(10);
  const storage = createStorage({
    [READING_LIST_STORAGE_KEY]: encoded([current]),
    [LEGACY_READING_LIST_STORAGE_KEY]: encoded([makePost(20)]),
  });
  assert.deepEqual(loadReadingList(storage).bookmarks, [current]);

  const emptyStorage = createStorage({
    [READING_LIST_STORAGE_KEY]: "[]",
    [LEGACY_READING_LIST_STORAGE_KEY]: encoded([makePost(20)]),
  });
  const empty = loadReadingList(emptyStorage);
  assert.deepEqual(empty.bookmarks, []);
  assert.equal(emptyStorage.values.has(LEGACY_READING_LIST_STORAGE_KEY), false);
});
test("legacy-only data migrates by writing current before removing legacy", () => {
  const legacyPost = makePost(7);
  const storage = createStorage({ [LEGACY_READING_LIST_STORAGE_KEY]: encoded([legacyPost]) });
  const result = loadReadingList(storage);
  assert.deepEqual(result.bookmarks, [legacyPost]);
  assert.deepEqual(storage.values.get(READING_LIST_STORAGE_KEY), encoded([legacyPost]));
  assert.equal(storage.values.has(LEGACY_READING_LIST_STORAGE_KEY), false);
  const writes = storage.operations.map(([operation, key]) => `${operation}:${key}`);
  assert.ok(writes.indexOf(`setItem:${READING_LIST_STORAGE_KEY}`) < writes.indexOf(`removeItem:${LEGACY_READING_LIST_STORAGE_KEY}`));
});
test("corrupt current data falls back to valid legacy data", () => {
  const legacyPost = makePost(8);
  const storage = createStorage({
    [READING_LIST_STORAGE_KEY]: "{broken",
    [LEGACY_READING_LIST_STORAGE_KEY]: encoded([legacyPost]),
  });
  assert.deepEqual(loadReadingList(storage).bookmarks, [legacyPost]);
  assert.deepEqual(JSON.parse(storage.values.get(READING_LIST_STORAGE_KEY)), [legacyPost]);
});
test("mixed current data keeps valid items and never merges legacy items", () => {
  const current = makePost(9);
  const storage = createStorage({
    [READING_LIST_STORAGE_KEY]: encoded([current, { id: 0 }]),
    [LEGACY_READING_LIST_STORAGE_KEY]: encoded([makePost(99)]),
  });
  const result = loadReadingList(storage);
  assert.deepEqual(result.bookmarks, [current]);
  assert.equal(storage.operations.some(([operation]) => operation === "setItem"), false);
});
test("all-invalid current data can recover from valid legacy bookmarks", () => {
  const legacyPost = makePost(15);
  const storage = createStorage({
    [READING_LIST_STORAGE_KEY]: encoded([{ id: 0 }]),
    [LEGACY_READING_LIST_STORAGE_KEY]: encoded([legacyPost]),
  });
  assert.deepEqual(loadReadingList(storage).bookmarks, [legacyPost]);
});
test("both corrupt keys require explicit recovery and remain byte-for-byte untouched", () => {
  const currentRaw = "not-json";
  const legacyRaw = '{"broken":true}';
  const storage = createStorage({
    [READING_LIST_STORAGE_KEY]: currentRaw,
    [LEGACY_READING_LIST_STORAGE_KEY]: legacyRaw,
  });
  const result = loadReadingList(storage);
  assert.equal(result.persistenceStatus, "recovery-required");
  assert.equal(result.canPersist, false);
  assert.equal(storage.values.get(READING_LIST_STORAGE_KEY), currentRaw);
  assert.equal(storage.values.get(LEGACY_READING_LIST_STORAGE_KEY), legacyRaw);
  assert.equal(storage.operations.some(([operation]) => operation === "setItem" || operation === "removeItem"), false);
});
test("current corrupt data with missing legacy is preserved for recovery", () => {
  const storage = createStorage({ [READING_LIST_STORAGE_KEY]: "[]oops" });
  const result = loadReadingList(storage);
  assert.equal(result.persistenceStatus, "recovery-required");
  assert.equal(storage.values.get(READING_LIST_STORAGE_KEY), "[]oops");
});
test("read failures keep storage untouched and switch to memory-only", () => {
  for (const failures of [{ getItem: READING_LIST_STORAGE_KEY }, { getItem: LEGACY_READING_LIST_STORAGE_KEY }]) {
    const storage = createStorage({}, failures);
    const result = loadReadingList(storage);
    assert.equal(result.persistenceStatus, "memory-only");
    assert.equal(result.canPersist, false);
    assert.equal(storage.operations.some(([operation]) => operation === "setItem" || operation === "removeItem"), false);
  }
});
test("failed migration write preserves the valid legacy value", () => {
  const legacyRaw = encoded([makePost(30)]);
  const storage = createStorage({ [LEGACY_READING_LIST_STORAGE_KEY]: legacyRaw }, { setItem: READING_LIST_STORAGE_KEY });
  const result = loadReadingList(storage);
  assert.deepEqual(result.bookmarks, [makePost(30)]);
  assert.equal(result.persistenceStatus, "memory-only");
  assert.equal(result.canPersist, false);
  assert.equal(storage.values.get(LEGACY_READING_LIST_STORAGE_KEY), legacyRaw);
  assert.equal(storage.values.has(READING_LIST_STORAGE_KEY), false);
});
test("legacy cleanup failure reports warning after current data is safely written", () => {
  const legacyPost = makePost(31);
  const storage = createStorage({ [LEGACY_READING_LIST_STORAGE_KEY]: encoded([legacyPost]) }, { removeItem: LEGACY_READING_LIST_STORAGE_KEY });
  const result = loadReadingList(storage);
  assert.deepEqual(result.bookmarks, [legacyPost]);
  assert.equal(result.persistenceStatus, "saved-with-warning");
  assert.equal(result.canPersist, true);
  assert.deepEqual(JSON.parse(storage.values.get(READING_LIST_STORAGE_KEY)), [legacyPost]);
  assert.equal(storage.values.has(LEGACY_READING_LIST_STORAGE_KEY), true);
});
test("successful migration is idempotent on subsequent load", () => {
  const storage = createStorage({ [LEGACY_READING_LIST_STORAGE_KEY]: encoded([makePost(40)]) });
  const first = loadReadingList(storage);
  const operationCount = storage.operations.length;
  const second = loadReadingList(storage);
  assert.deepEqual(second.bookmarks, first.bookmarks);
  assert.equal(storage.operations.length, operationCount + 2);
  assert.deepEqual(storage.operations.at(-2), ["getItem", READING_LIST_STORAGE_KEY]);
  assert.deepEqual(storage.operations.at(-1), ["removeItem", LEGACY_READING_LIST_STORAGE_KEY]);
});
test("explicit reset writes empty current data before deleting legacy", () => {
  const storage = createStorage({
    [READING_LIST_STORAGE_KEY]: "bad-current",
    [LEGACY_READING_LIST_STORAGE_KEY]: "bad-legacy",
  });
  const result = resetStoredReadingList(storage);
  assert.deepEqual(result, { persistenceStatus: "available", canPersist: true, written: true });
  assert.equal(storage.values.get(READING_LIST_STORAGE_KEY), "[]");
  assert.equal(storage.values.has(LEGACY_READING_LIST_STORAGE_KEY), false);
});
test("reset write failure preserves unreadable raw values", () => {
  const storage = createStorage({
    [READING_LIST_STORAGE_KEY]: "bad-current",
    [LEGACY_READING_LIST_STORAGE_KEY]: "bad-legacy",
  }, { setItem: READING_LIST_STORAGE_KEY });
  const result = resetStoredReadingList(storage);
  assert.deepEqual(result, { persistenceStatus: "recovery-required", canPersist: false, written: false });
  assert.equal(storage.values.get(READING_LIST_STORAGE_KEY), "bad-current");
  assert.equal(storage.values.get(LEGACY_READING_LIST_STORAGE_KEY), "bad-legacy");
});
test("reset cleanup failure keeps the new authoritative empty current list", () => {
  const storage = createStorage({ [LEGACY_READING_LIST_STORAGE_KEY]: "bad-legacy" }, { removeItem: LEGACY_READING_LIST_STORAGE_KEY });
  const result = resetStoredReadingList(storage);
  assert.deepEqual(result, { persistenceStatus: "saved-with-warning", canPersist: true, written: true });
  assert.equal(storage.values.get(READING_LIST_STORAGE_KEY), "[]");
  assert.equal(storage.values.has(LEGACY_READING_LIST_STORAGE_KEY), true);
});
