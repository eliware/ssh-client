import { expect, jest, test } from "@jest/globals";
import rejectConnectionCloseError from "../../../../../src/connection/lifecycle/client/close/error.mjs";

test("rejects with a connection cleanup error", () => {
  const cause = Error("shutdown");
  const reject = jest.fn();

  rejectConnectionCloseError(reject, cause);

  expect(reject).toHaveBeenCalledWith(
    expect.objectContaining({
      message: "SSH connection close failed",
      code: "SSH_CONNECTION",
      cause,
      context: { operation: "close", phase: "cleanup" },
    }),
  );
});
