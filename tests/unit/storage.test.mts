import { test } from "node:test";
import assert from "node:assert/strict";

import {
  validateStoragePath,
  getTrustedPhotoUrl,
} from "../../server/services/storage.service.ts";

const slug = "wedding-event";
const guestId = "guest-123";
const validPath = `${slug}/${guestId}/photo.jpg`;

test("accepts a valid storage path", () => {
  assert.doesNotThrow(() =>
    validateStoragePath(validPath, slug, guestId)
  );
});

test("rejects another event path", () => {
  assert.throws(() =>
    validateStoragePath(
      "another-event/guest-123/photo.jpg",
      slug,
      guestId
    )
  );
});

test("rejects another guest path", () => {
  assert.throws(() =>
    validateStoragePath(
      "wedding-event/guest-456/photo.jpg",
      slug,
      guestId
    )
  );
});

test("rejects empty storage paths", () => {
  assert.throws(() =>
    validateStoragePath("", slug, guestId)
  );
});

test("rejects path traversal", () => {
  assert.throws(() =>
    validateStoragePath(
      `${slug}/${guestId}/..`,
      slug,
      guestId
    )
  );
});

test("rejects encoded traversal", () => {
  assert.throws(() =>
    validateStoragePath(
      `${slug}/${guestId}/%2e%2e`,
      slug,
      guestId
    )
  );
});

test("rejects additional directories", () => {
  assert.throws(() =>
    validateStoragePath(
      `${slug}/${guestId}/folder/photo.jpg`,
      slug,
      guestId
    )
  );
});

test("rejects external URLs as storage paths", () => {
  assert.throws(() =>
    validateStoragePath(
      "https://example.com/photo.jpg",
      slug,
      guestId
    )
  );
});

test("rejects query parameters in storage paths", () => {
  assert.throws(() =>
    validateStoragePath(
      `${validPath}?download=true`,
      slug,
      guestId
    )
  );
});

test("generates a trusted Supabase URL", () => {


  const previous = process.env.NEXT_PUBLIC_SUPABASE_URL;

  try {
    process.env.NEXT_PUBLIC_SUPABASE_URL =
      "https://example.supabase.co";

    assert.equal(
      getTrustedPhotoUrl(validPath),
      `https://example.supabase.co/storage/v1/object/public/event-photos/${validPath}`
    );
  } finally {
    if (previous === undefined) {
      delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    } else {
      process.env.NEXT_PUBLIC_SUPABASE_URL = previous;
    }
  }
});

test("rejects insecure Supabase URLs", () => {
  const previous = process.env.NEXT_PUBLIC_SUPABASE_URL;

  try {
    process.env.NEXT_PUBLIC_SUPABASE_URL =
      "http://example.supabase.co";

    assert.throws(() => getTrustedPhotoUrl(validPath));
  } finally {
    if (previous === undefined) {
      delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    } else {
      process.env.NEXT_PUBLIC_SUPABASE_URL = previous;
    }
  }
});

test("rejects missing Supabase configuration", () => {
  const previous = process.env.NEXT_PUBLIC_SUPABASE_URL;

  try {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;

    assert.throws(() => getTrustedPhotoUrl(validPath));
  } finally {
    if (previous !== undefined) {
      process.env.NEXT_PUBLIC_SUPABASE_URL = previous;
    }
  }
});
