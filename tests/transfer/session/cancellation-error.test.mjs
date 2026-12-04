import { expect, test } from "@jest/globals";
import cancellationError from "../../../src/transfer/session/cancellation-error.mjs";

test("creates a transfer cancellation error", () => {
  expect(cancellationError("upload")).toMatchObject({ code: "SSH_CANCELLED" });
});
