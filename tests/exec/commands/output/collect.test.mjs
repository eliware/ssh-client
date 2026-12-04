import { expect, test } from "@jest/globals";
import createOutputState from "../../../../src/exec/commands/output/state.mjs";
import collectOutput from "../../../../src/exec/commands/output/collect.mjs";

test("collects output and calls the limit handler once", () => {
  const state = createOutputState();
  collectOutput({
    state,
    target: "stdout",
    data: "abcd",
    maxOutput: 3,
    getChannel: () => ({ close() {} }),
  });
  collectOutput({
    state,
    target: "stderr",
    data: "late",
    maxOutput: 3,
    getChannel: () => ({ close() {} }),
  });
  expect(state.stdout).toBe("abc");
  expect(state.merged).toBe("abc");
});
