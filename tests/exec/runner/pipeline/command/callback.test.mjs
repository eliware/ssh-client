import { expect, jest, test } from "@jest/globals";
import createCommandCallback from "../../../../../src/exec/runner/pipeline/command/callback.mjs";

test("attaches channel listeners and stores the active stream", () => {
  const listeners = new Map();
  const context = {
    commandTimeout: 0,
    keepAlive: false,
    conn: {},
    isSettled: () => false,
    setActiveTimer: jest.fn(),
    setCommandStarting: jest.fn(),
    clearActiveTimer: jest.fn(),
    finish: jest.fn(),
  };
  const channel = { value: undefined };
  const output = { add: jest.fn(), onLimit: jest.fn() };
  const callback = createCommandCallback({
    context,
    command: "run",
    output,
    started: 0,
    channel,
  });
  const stream = {
    on(event, handler) {
      listeners.set(event, handler);
      return this;
    },
    stderr: {
      on(event, handler) {
        listeners.set(`stderr:${event}`, handler);
        return this;
      },
    },
  };
  callback.done(null, stream);
  expect(channel.value).toBe(stream);
  expect([...listeners.keys()]).toEqual([
    "exit",
    "close",
    "data",
    "error",
    "stderr:data",
    "stderr:error",
  ]);
  expect(context.setCommandStarting).toHaveBeenCalledWith(false);
});
