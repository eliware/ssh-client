import { expect, test } from "@jest/globals";
import selectTransferError from "../../../../src/transfer/session/settlement/cleanup-error.mjs";

test("uses cleanup failure only when transfer succeeded", () => {
  const closeError = Error("close failed");
  expect(selectTransferError("download", undefined, closeError)).toMatchObject({
    code: "SSH_SFTP",
    cause: closeError,
    context: { operation: "download", phase: "cleanup" },
  });
  const transferError = Error("transfer failed");
  expect(selectTransferError("upload", transferError, closeError)).toBe(transferError);
  expect(selectTransferError("upload", undefined, undefined)).toBeUndefined();
});
