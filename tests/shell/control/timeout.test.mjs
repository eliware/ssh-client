import { expect, jest, test } from "@jest/globals";
import startShellControlTimeout from "../../../src/shell/control/timeout.mjs";

test("cancels shell setup when the timeout expires", () => {
  jest.useFakeTimers();
  try {
    const cancel = jest.fn();
    startShellControlTimeout(1, cancel);
    jest.advanceTimersByTime(1);
    expect(cancel).toHaveBeenCalledWith("SSH_TIMEOUT", "SSH shell timed out");
  } finally {
    jest.useRealTimers();
  }
});
