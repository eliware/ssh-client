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

test("coordinates command invocation with its callback handler", () => {
  const context = createContext();
  const stream = { on: jest.fn(), stderr: { on: jest.fn() } };
  const channel = {};
  const settlement = createCommandSettlement({
    context,
    command: "run",
    output: {},
    channel,
    timer: { clear: jest.fn() },
  });
  settlement.invoke((done) => done(null, stream));
  expect(channel.value).toBe(stream);
  expect(context.setCommandStarting).toHaveBeenCalledWith(false);
});

test("does not handle a command callback after context settlement", () => {
  const context = createContext({ isSettled: () => true });
  const settlement = createCommandSettlement({
    context,
    command: "run",
    timer: { clear: jest.fn() },
    channel: {},
  });
  settlement.done(Error("late"));
  expect(context.finish).not.toHaveBeenCalled();
});

test("coordinates command timeout completion", () => {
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
