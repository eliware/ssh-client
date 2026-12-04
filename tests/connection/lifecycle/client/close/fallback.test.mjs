import { expect, jest, test } from "@jest/globals";
import startCloseFallback from "../../../../../src/connection/lifecycle/client/close/fallback.mjs";

test("destroys a client and finishes after the close timeout", () => {
  jest.useFakeTimers();
  try {
    const destroy = jest.fn();
    const finish = jest.fn();
    const timer = startCloseFallback({ destroy }, finish);
    jest.advanceTimersByTime(1000);
    expect(destroy).toHaveBeenCalledTimes(1);
    expect(finish).toHaveBeenCalledTimes(1);
    clearTimeout(timer);
  } finally {
    jest.useRealTimers();
  }
});
