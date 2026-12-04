import { expect, test } from "@jest/globals";
import createCleanupError from "../../../src/transfer/session/cleanup-error.mjs";

test("describes a failed SFTP cleanup", () => {
  const cause = Error("close failed");
  expect(createCleanupError("upload", cause)).toMatchObject({
    code: "SSH_SFTP",
    cause,
    context: { operation: "upload", phase: "cleanup" },
  });
});
