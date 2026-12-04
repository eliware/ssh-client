import { expect, jest, test } from "@jest/globals";
import createOutputState from "../../../../src/exec/commands/output/state.mjs";
import collectOutput from "../../../../src/exec/commands/output/collect.mjs";

test("collects output and calls the limit handler once", () => {
  const state = createOutputState();
  const close = jest.fn();
  const onLimit = jest.fn();
  collectOutput({
    state,
    target: "stdout",
    data: "abcd",
    maxOutput: 3,
    getChannel: () => ({ close }),
    onLimit,
  });
  collectOutput({
    state,
    target: "stderr",
    data: "late",
    maxOutput: 3,
    getChannel: () => ({ close }),
    onLimit,
  });
  expect(state.stdout).toBe("abc");
  expect(state.truncated).toBe(true);
  expect(onLimit).toHaveBeenCalledTimes(1);
  expect(close).toHaveBeenCalledTimes(1);
});

test("collects output below the limit without a limit handler", () => {
  const state = createOutputState();
  collectOutput({ state, target: "stderr", data: "ok", maxOutput: 3 });
  expect(state.stderr).toBe("ok");
  expect(state.truncated).toBe(false);
});
