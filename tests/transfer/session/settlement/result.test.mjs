import { expect, jest, test } from "@jest/globals";
import normalizeTransferError from "../../../../src/transfer/session/normalize-error.mjs";
import finishTransferResult from "../../../../src/transfer/session/settlement/result.mjs";

test("resolves a successful transfer result", () => {
  const resolve = jest.fn();
  const reject = jest.fn();
  finishTransferResult({
    operation: "upload",
    result: "done",
    resolve,
    reject,
    normalizeTransferError,
  });

  expect(resolve).toHaveBeenCalledWith("done");
  expect(reject).not.toHaveBeenCalled();
});

test("reports a cleanup failure when the transfer succeeded", () => {
  const resolve = jest.fn();
  const reject = jest.fn();
  finishTransferResult({
    operation: "download",
    closeError: Error("close failed"),
    resolve,
    reject,
    normalizeTransferError,
  });

  expect(resolve).not.toHaveBeenCalled();
  expect(reject).toHaveBeenCalledWith(
    expect.objectContaining({
      code: "SSH_SFTP",
      context: { operation: "download", phase: "cleanup" },
    }),
  );
});

test("keeps the transfer failure when cleanup also fails", () => {
  const resolve = jest.fn();
  const reject = jest.fn();
  const failure = Error("transfer failed");
  finishTransferResult({
    operation: "upload",
    error: failure,
    closeError: Error("close failed"),
    resolve,
    reject,
    normalizeTransferError,
  });

  expect(reject).toHaveBeenCalledWith(
    expect.objectContaining({ code: "SSH_TRANSFER", cause: failure }),
  );
  expect(resolve).not.toHaveBeenCalled();
});
