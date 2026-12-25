import { expect, jest, test } from "@jest/globals";
import createCommandTimeoutSettlement from "../../../../../../src/exec/runner/pipeline/command/settlement/timeout.mjs";

test("marks command completion before reporting a timeout", () => {
  let completed = false;
  const context = { finish: jest.fn() };
  const timeout = createCommandTimeoutSettlement(context, () => {
    completed = true;
  });
  const error = Error("timeout");

  timeout(error);

  expect(completed).toBe(true);
  expect(context.finish).toHaveBeenCalledWith(error);
});
