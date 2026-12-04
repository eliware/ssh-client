import { expect, test } from "@jest/globals";
import normalizeShellStreamError from "../../../../src/shell/stream/error/normalize.mjs";

test("normalizes shell stream errors with their context and cause", () => {
  const cause = Error("broken");
  expect(normalizeShellStreamError(cause)).toMatchObject({
    message: "SSH shell error: broken",
    code: "SSH_SHELL",
    cause,
    context: { operation: "shell", phase: "stream" },
  });
});

test("normalizes string shell stream errors", () => {
  expect(normalizeShellStreamError("broken")).toMatchObject({
    message: "SSH shell error: broken",
    code: "SSH_SHELL",
    cause: "broken",
  });
});
