import { expect, test } from "@jest/globals";
import createExecutionState from "../../../../../src/exec/runner/pipeline/create-execution/state.mjs";

test("creates independent result collections", () => {
  const state = createExecutionState();
  const anotherState = createExecutionState();

  expect(state.results).not.toBe(anotherState.results);
});
