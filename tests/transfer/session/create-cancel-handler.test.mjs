import { expect, jest, test } from "@jest/globals";
import createTransferCancelHandler from "../../../src/transfer/session/create-cancel-handler.mjs";

test("finishes with a transfer cancellation error", () => {
  const finish = jest.fn();
  createTransferCancelHandler("upload", finish)();
  expect(finish).toHaveBeenCalledWith(
    expect.objectContaining({
      code: "SSH_CANCELLED",
      context: { operation: "upload", phase: "transfer" },
    }),
  );
});
