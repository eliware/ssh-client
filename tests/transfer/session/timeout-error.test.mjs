import { expect, test } from "@jest/globals";
import timeoutError from "../../../src/transfer/session/timeout-error.mjs";

test("creates a transfer timeout error", () => {
  expect(timeoutError("upload")).toMatchObject({ code: "SSH_TIMEOUT" });
});
