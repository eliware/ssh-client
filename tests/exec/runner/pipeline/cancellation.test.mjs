import { expect, jest, test } from "@jest/globals";
import attachExecutionCancellation from "../../../../src/exec/runner/pipeline/cancellation.mjs";

test("reports cancellation through the execution finisher", () => {
  const controller = new AbortController();
  const finish = jest.fn();
  const abort = attachExecutionCancellation(controller.signal, finish);
  expect(typeof abort).toBe("function");
  controller.abort();
  expect(finish).toHaveBeenCalledWith(
    expect.objectContaining({
      code: "SSH_CANCELLED",
      context: { operation: "exec", phase: "queue" },
    }),
  );
});

test("supports execution without a signal", () => {
  expect(typeof attachExecutionCancellation(undefined, jest.fn())).toBe("function");
});
