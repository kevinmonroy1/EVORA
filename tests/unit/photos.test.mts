import { test } from "node:test";
import assert from "node:assert/strict";

import {
  validatePhoto,
  validatePhotoBatch,
  getRemainingPhotoCount,
  isAllowedImageType,
  MAX_IMAGE_SIZE,
} from "../../server/services/photos.service.ts";

const validPhoto = {
  name: "photo.jpg",
  type: "image/jpeg",
  size: 1024,
};

test("accepts a valid JPEG image", () => {
  assert.doesNotThrow(() => validatePhoto(validPhoto));
});

test("accepts supported image formats", () => {
  for (const type of [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/heic",
    "image/heif",
  ]) {
    assert.equal(isAllowedImageType(type), true);
  }
});

test("rejects SVG images", () => {
  assert.throws(() =>
    validatePhoto({ ...validPhoto, type: "image/svg+xml" })
  );
});

test("rejects unsupported files", () => {
  assert.throws(() =>
    validatePhoto({ ...validPhoto, type: "application/pdf" })
  );
});

test("rejects empty files", () => {
  assert.throws(() =>
    validatePhoto({ ...validPhoto, size: 0 })
  );
});

test("rejects oversized images", () => {
  assert.throws(() =>
    validatePhoto({ ...validPhoto, size: MAX_IMAGE_SIZE + 1 })
  );
});

test("accepts the maximum allowed file size", () => {
  assert.doesNotThrow(() =>
    validatePhoto({ ...validPhoto, size: MAX_IMAGE_SIZE })
  );
});

test("rejects empty filenames", () => {
  assert.throws(() =>
    validatePhoto({ ...validPhoto, name: "" })
  );
});

test("rejects excessively long filenames", () => {
  assert.throws(() =>
    validatePhoto({ ...validPhoto, name: "a".repeat(256) })
  );
});

test("calculates remaining photo capacity", () => {
  assert.equal(getRemainingPhotoCount(3, 10), 7);
});

test("never returns negative remaining capacity", () => {
  assert.equal(getRemainingPhotoCount(15, 10), 0);
});

test("rejects negative photo counts", () => {
  assert.throws(() => getRemainingPhotoCount(-1, 10));
});

test("rejects fractional photo counts", () => {
  assert.throws(() => getRemainingPhotoCount(1.5, 10));
});

test("accepts a valid photo batch", () => {
  assert.doesNotThrow(() =>
    validatePhotoBatch([validPhoto, validPhoto], 2, 5)
  );
});

test("rejects batches exceeding guest capacity", () => {
  assert.throws(() =>
    validatePhotoBatch([validPhoto, validPhoto], 4, 5)
  );
});

test("rejects empty photo batches", () => {
  assert.throws(() => validatePhotoBatch([], 0, 5));
});

test("rejects a batch containing an invalid photo", () => {
  assert.throws(() =>
    validatePhotoBatch([
      validPhoto,
      { ...validPhoto, size: 0 },
    ], 0, 5)
  );
});
