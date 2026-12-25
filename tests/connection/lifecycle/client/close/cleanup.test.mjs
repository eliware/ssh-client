import { expect, jest, test } from "@jest/globals";
import cleanupClose from "../../../../../src/connection/lifecycle/client/close/cleanup.mjs";

test("clears the close fallback and detaches its event listeners", () => {
  jest.useFakeTimers();
  try {
    const fallback = setTimeout(jest.fn(), 1000);
    const detachEvents = jest.fn();

    cleanupClose(fallback, detachEvents);

    expect(jest.getTimerCount()).toBe(0);
    expect(detachEvents).toHaveBeenCalledTimes(1);
  } finally {
    jest.useRealTimers();
  }
});
