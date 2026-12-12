import { expect, test } from "@jest/globals";
import normalizeTransferError from "../../../src/transfer/session/normalize-error.mjs";
import cancellationError from "../../../src/transfer/session/cancellation-error.mjs";

test("normalizes transfer errors", () => {
  expect(normalizeTransferError("upload", Error("failed"))).toMatchObject({ code: "SSH_TRANSFER" });
  expect(normalizeTransferError("upload", "failed").message).toContain("failed");
  const existing = cancellationError("upload");
  expect(normalizeTransferError("upload", existing)).toBe(existing);
});
