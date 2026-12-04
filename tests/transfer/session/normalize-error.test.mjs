import { expect, test } from "@jest/globals";
import normalizeTransferError from "../../../src/transfer/session/normalize-error.mjs";

test("normalizes transfer errors", () => {
  expect(normalizeTransferError("upload", Error("failed"))).toMatchObject({ code: "SSH_TRANSFER" });
});
