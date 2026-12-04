import { expect, test, jest } from "@jest/globals";
import attachTransferCancellation from "../../../src/transfer/options/cancellation.mjs";

test("attaches a cancellation handler", () => {
  const controller = new AbortController();
  const cancel = jest.fn();
  attachTransferCancellation(controller.signal, cancel);
  controller.abort();
  expect(cancel).toHaveBeenCalledTimes(1);
});

test("handles an already aborted signal", () => {
  const controller = new AbortController();
  controller.abort();
  const cancel = jest.fn();
  attachTransferCancellation(controller.signal, cancel);
  expect(cancel).toHaveBeenCalledTimes(1);
});
