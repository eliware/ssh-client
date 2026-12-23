import { EventEmitter } from "node:events";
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

test("ignores repeated callbacks after starting a command channel", () => {
  const stream = new EventEmitter();
  stream.stderr = new EventEmitter();
  stream.close = jest.fn();
  const extra = { close: jest.fn() };
  const channel = {};
  const settlement = createCommandSettlement({
    context: createContext(),
    command: "run",
    output: {},
    timer: { clear: jest.fn() },
    channel,
  });
  settlement.done(null, stream);
  settlement.done(null, stream);
  settlement.done(null, extra);
  expect(channel.value).toBe(stream);
  expect(stream.listenerCount("close")).toBe(1);
  expect(stream.close).not.toHaveBeenCalled();
  expect(extra.close).toHaveBeenCalledTimes(1);
});
