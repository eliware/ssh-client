import { expect, jest, test } from "@jest/globals";
import createCommandSettlement from "../../../../../src/exec/runner/pipeline/command/settlement.mjs";

function createContext(overrides = {}) {
  return {
    isSettled: () => false,
    setCommandStarting: jest.fn(),
    finish: jest.fn(),
    ...overrides,
  };
}

test("normalizes callback and invocation failures", () => {
  const context = createContext();
  const timer = { clear: jest.fn() };
  const settlement = createCommandSettlement({ context, command: "run", timer, channel: {} });
  settlement.invoke((done) => done(Error("callback")));
  expect(context.finish).toHaveBeenCalledWith(expect.objectContaining({ code: "SSH_EXEC" }));
  expect(timer.clear).toHaveBeenCalled();
});

test("ignores invocation failures after settlement", () => {
  const context = createContext({ isSettled: () => true });
  const settlement = createCommandSettlement({
    context,
    command: "run",
    timer: { clear: jest.fn() },
    channel: {},
  });
  settlement.invoke(() => {
    throw Error("late");
  });
  expect(context.finish).not.toHaveBeenCalled();
});

test("settles command timeouts", () => {
  const context = createContext();
  const settlement = createCommandSettlement({
    context,
    command: "run",
    timer: { clear: jest.fn() },
    channel: {},
  });
  const error = Error("timeout");
  settlement.timeout(error);
  expect(context.finish).toHaveBeenCalledWith(error);
});
