import { expect, jest, test } from "@jest/globals";
import createExecutionReadiness from "../../../../../src/exec/runner/pipeline/create-execution/readiness.mjs";

test("clears the connection timer and advances only once", () => {
  const state = { readyHandled: false, ended: false, transportClosed: false };
  const clearConnectionTimer = jest.fn();
  const next = jest.fn();
  const onReady = createExecutionReadiness({ state, next, clearConnectionTimer });

  onReady();
  onReady();

  expect(state.readyHandled).toBe(true);
  expect(clearConnectionTimer).toHaveBeenCalledTimes(1);
  expect(next).toHaveBeenCalledTimes(1);
});

test.each([
  [{ readyHandled: true, ended: false, transportClosed: false }],
  [{ readyHandled: false, ended: true, transportClosed: false }],
  [{ readyHandled: false, ended: false, transportClosed: true }],
])("ignores readiness after the pipeline cannot advance", (state) => {
  const clearConnectionTimer = jest.fn();
  const next = jest.fn();
  createExecutionReadiness({ state, next, clearConnectionTimer })();

  expect(clearConnectionTimer).not.toHaveBeenCalled();
  expect(next).not.toHaveBeenCalled();
});
