import { expect, jest, test } from "@jest/globals";
import dispatchTransferCloseResult from "../../../../src/transfer/session/settlement/close-result.mjs";

test("dispatches synchronous close errors", () => {
  const finish = jest.fn();
  const error = Error("close failed");
  dispatchTransferCloseResult(error, finish);
  expect(finish).toHaveBeenCalledWith(error);
});

test("waits for asynchronous close results", async () => {
  const finish = jest.fn();
  dispatchTransferCloseResult(Promise.resolve(), finish);
  await Promise.resolve();
  expect(finish).toHaveBeenCalledWith();
});

test("dispatches asynchronous close failures", async () => {
  const finish = jest.fn();
  const error = Error("close failed");
  dispatchTransferCloseResult(Promise.reject(error), finish);
  await Promise.resolve();
  expect(finish).toHaveBeenCalledWith(error);
});
