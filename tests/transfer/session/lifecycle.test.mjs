import { expect, jest, test } from "@jest/globals";
import createTransferLifecycle from "../../../src/transfer/session/lifecycle.mjs";

test("attaches and detaches cancellation and starts the timeout", () => {
  jest.useFakeTimers();
  const signal = {
    aborted: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  };
  const cancel = jest.fn();
  const timeout = jest.fn();
  const lifecycle = createTransferLifecycle(signal, 5);
  lifecycle.start(cancel, timeout);
  expect(signal.addEventListener).toHaveBeenCalledWith("abort", cancel, { once: true });
  jest.advanceTimersByTime(5);
  expect(timeout).toHaveBeenCalledTimes(1);
  lifecycle.cleanup();
  expect(signal.removeEventListener).toHaveBeenCalledWith("abort", cancel);
  jest.useRealTimers();
});

test("handles already aborted signals without a timeout", () => {
  const signal = { aborted: true, removeEventListener: jest.fn() };
  const cancel = jest.fn();
  const timeout = jest.fn();
  const lifecycle = createTransferLifecycle(signal, 5);
  lifecycle.start(cancel, timeout);
  expect(cancel).toHaveBeenCalledTimes(1);
  lifecycle.cleanup();
  expect(timeout).not.toHaveBeenCalled();
  expect(signal.removeEventListener).toHaveBeenCalledWith("abort", cancel);
  createTransferLifecycle(undefined, 0).cleanup();
});
