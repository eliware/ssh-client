import { expect, test } from "@jest/globals";
import createConnectionCloseError from "../../../../../src/connection/lifecycle/client/close/error.mjs";

test("builds the connection cleanup error", () => {
  const cause = Error("shutdown");

  expect(createConnectionCloseError(cause)).toMatchObject({
    message: "SSH connection close failed",
    code: "SSH_CONNECTION",
    cause,
    context: { operation: "close", phase: "cleanup" },
  });
});
