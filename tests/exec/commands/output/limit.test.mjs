import { expect, jest, test } from "@jest/globals";
import enforceOutputLimit from "../../../../src/exec/commands/output/limit.mjs";

test("marks exhausted output as truncated and closes its channel", () => {
  const state = { stdoutBytes: 3, stderrBytes: 0, truncated: false };
  const close = jest.fn();
  enforceOutputLimit({
    state,
    maxOutput: 3,
    current: 3,
    chunkBytes: 1,
    consumed: 0,
    getChannel: () => ({ close }),
  });
  expect(state.truncated).toBe(true);
  expect(close).toHaveBeenCalledTimes(1);
});

test("keeps output below its byte limit open", () => {
  const state = { stdoutBytes: 1, stderrBytes: 0, truncated: false };
  const close = jest.fn();
  enforceOutputLimit({
    state,
    maxOutput: 3,
    current: 1,
    chunkBytes: 1,
    consumed: 1,
    getChannel: () => ({ close }),
  });
  expect(state.truncated).toBe(false);
  expect(close).not.toHaveBeenCalled();
});

test("does not mark exact-limit output as truncated", () => {
  const state = { stdoutBytes: 1, stderrBytes: 0, truncated: false };
  const close = jest.fn();
  enforceOutputLimit({
    state,
    maxOutput: 3,
    current: 1,
    chunkBytes: 2,
    consumed: 2,
    getChannel: () => ({ close }),
  });
  expect(state.truncated).toBe(false);
  expect(close).not.toHaveBeenCalled();
});

test("does not mark an empty chunk after the limit as truncated", () => {
  const state = { stdoutBytes: 3, stderrBytes: 0, truncated: false };
  const close = jest.fn();
  enforceOutputLimit({
    state,
    maxOutput: 3,
    current: 3,
    chunkBytes: 0,
    getChannel: () => ({ close }),
  });
  expect(state.truncated).toBe(false);
  expect(close).not.toHaveBeenCalled();
});

test("keeps output state untruncated below its limit", () => {
  const state = { stdoutBytes: 1, stderrBytes: 0, truncated: false };
  const remaining = enforceOutputLimit({ state, maxOutput: 3, current: 1 });
  expect(remaining).toBe(2);
  expect(state.truncated).toBe(false);
});
