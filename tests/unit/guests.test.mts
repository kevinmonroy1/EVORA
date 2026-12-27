import { test } from "node:test";
import assert from "node:assert/strict";

import {
  validateGuestName,
  normalizeGuestName,
  canGuestUpload,
} from "../../server/services/guests.service.ts";

test("accepts valid guest names", () => {
  assert.equal(validateGuestName("Kevin Monroy"), "Kevin Monroy");
});

test("removes unnecessary whitespace", () => {
  assert.equal(
    validateGuestName("  Kevin   Monroy  "),
    "Kevin Monroy"
  );
});

test("normalizes uppercase names", () => {
  assert.equal(
    normalizeGuestName("KEVIN MONROY"),
    "kevin monroy"
  );
});

test("normalizes accented names", () => {
  assert.equal(normalizeGuestName("José García"), "jose garcia");
});

test("rejects empty guest names", () => {
  assert.throws(() => validateGuestName(""));
});

test("rejects short guest names", () => {
  assert.throws(() => validateGuestName("A"));
});

test("rejects excessively long names", () => {
  assert.throws(() => validateGuestName("a".repeat(101)));
});

test("rejects invalid characters", () => {
  assert.throws(() => validateGuestName("<script>"));
});

test("rejects non-string input", () => {
  assert.throws(() => validateGuestName(null));
});

test("allows eligible guests to upload", () => {
  assert.equal(canGuestUpload(true, "incomplete", 2, 10), true);
});

test("rejects uploads for closed events", () => {
  assert.equal(canGuestUpload(false, "empty", 0, 10), false);
});

test("rejects blocked guests", () => {
  assert.equal(canGuestUpload(true, "blocked", 0, 10), false);
});

test("rejects guests without remaining capacity", () => {
  assert.equal(canGuestUpload(true, "complete", 10, 10), false);
});

test("rejects invalid photo counts", () => {
  assert.equal(canGuestUpload(true, "empty", -1, 10), false);
});
