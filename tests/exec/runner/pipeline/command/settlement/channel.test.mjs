import { EventEmitter } from "node:events";
import { expect, jest, test } from "@jest/globals";
import createCommandChannelHandler from "../../../../../../src/exec/runner/pipeline/command/settlement/channel.mjs";

function createContext(overrides = {}) {
  return { isSettled: () => false, setCommandStarting: jest.fn(), ...overrides };
}

test("starts one command channel and closes an extra callback stream", () => {
  const stream = new EventEmitter();
  stream.stderr = new EventEmitter();
  stream.close = jest.fn();
  const extra = { close: jest.fn() };
  const channel = {};
  const done = createCommandChannelHandler({
    context: createContext(),
    command: "run",
    output: {},
    timer: { clear: jest.fn() },
    channel,
    isCompleted: () => false,
    markCompleted: jest.fn(),
    fail: jest.fn(),
  });

  done(null, stream);
  done(null, stream);
  done(null, extra);

  expect(channel.value).toBe(stream);
  expect(stream.listenerCount("close")).toBe(1);
  expect(stream.close).not.toHaveBeenCalled();
  expect(extra.close).toHaveBeenCalledTimes(1);
});

test("passes a command channel error to failure settlement", () => {
  const fail = jest.fn();
  const error = Error("channel failure");
  const done = createCommandChannelHandler({
    context: createContext(),
    command: "run",
    output: {},
    timer: { clear: jest.fn() },
    channel: {},
    isCompleted: () => false,
    markCompleted: jest.fn(),
    fail,
  });

  done(error);

  expect(fail).toHaveBeenCalledWith(error);
});
