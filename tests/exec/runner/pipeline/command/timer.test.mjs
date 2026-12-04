import { expect, jest, test } from "@jest/globals";
import createCommandTimer from "../../../../../src/exec/runner/pipeline/command/timer.mjs";
import createCommandCallback from "../../../../../src/exec/runner/pipeline/command/callback.mjs";
import sshExec from "../../../../../src/exec/runner/pipeline/execute.mjs";

function createContext(overrides = {}) {
  return {
    commandTimeout: 5,
    keepAlive: false,
    conn: { end: jest.fn(), destroy: jest.fn() },
    getCommandChannel: () => ({ close: jest.fn() }),
    setActiveTimer: jest.fn(),
    clearActiveTimer: jest.fn(),
    isSettled: () => false,
    setCommandStarting: jest.fn(),
    finish: jest.fn(),
    ...overrides,
  };
}

test("registers and clears the command timeout", () => {
  jest.useFakeTimers();
  try {
    const context = createContext();
    const onTimeout = jest.fn();
    const timer = createCommandTimer(context, onTimeout);
    expect(context.setActiveTimer).toHaveBeenCalledWith(timer.timer);
    timer.clear();
    expect(context.clearActiveTimer).toHaveBeenCalledWith(timer.timer);
    jest.advanceTimersByTime(5);
    expect(onTimeout).not.toHaveBeenCalled();
  } finally {
    jest.useRealTimers();
  }
});

test("closes a late command stream after a command timeout", () => {
  jest.useFakeTimers();
  try {
    const context = createContext({ commandTimeout: 5 });
    const callback = createCommandCallback({ context, command: "run", output: {}, started: 0 });
    jest.advanceTimersByTime(5);
    const close = jest.fn();
    callback.done(null, { close });
    expect(context.finish).toHaveBeenCalledWith(
      expect.objectContaining({ code: "SSH_COMMAND_TIMEOUT" }),
    );
    expect(close).toHaveBeenCalledTimes(1);
  } finally {
    jest.useRealTimers();
  }
});

test("closes a command channel when its timeout expires", () => {
  jest.useFakeTimers();
  try {
    const close = jest.fn();
    const onTimeout = jest.fn();
    createCommandTimer(createContext({ getCommandChannel: () => ({ close }) }), onTimeout);
    jest.advanceTimersByTime(5);
    expect(onTimeout).toHaveBeenCalledWith(
      expect.objectContaining({ code: "SSH_COMMAND_TIMEOUT" }),
    );
    expect(close).toHaveBeenCalledTimes(1);
  } finally {
    jest.useRealTimers();
  }
});

test("ends a reusable connection when a command timeout expires", () => {
  jest.useFakeTimers();
  try {
    const end = jest.fn();
    createCommandTimer(createContext({ keepAlive: true, conn: { end } }), jest.fn());
    jest.advanceTimersByTime(5);
    expect(end).toHaveBeenCalledTimes(1);
  } finally {
    jest.useRealTimers();
  }
});

test("destroys a reusable connection when timeout cleanup cannot end it", () => {
  jest.useFakeTimers();
  try {
    const destroy = jest.fn();
    const conn = {
      end: () => {
        throw Error("closed");
      },
      destroy,
    };
    createCommandTimer(createContext({ keepAlive: true, conn }), jest.fn());
    jest.advanceTimersByTime(5);
    expect(destroy).toHaveBeenCalledTimes(1);
  } finally {
    jest.useRealTimers();
  }
});

test("reports a remote command timeout through the execution pipeline", async () => {
  class Client {
    on(event, callback) {
      if (event === "ready") this.ready = callback;
      return this;
    }
    connect() {
      this.ready();
    }
    end() {}
    exec(_command, callback) {
      callback(null, {
        close() {},
        on() {
          return this;
        },
        stderr: {
          on() {
            return this;
          },
        },
      });
    }
  }
  await expect(
    sshExec({
      host: "x",
      commands: ["hang"],
      privateKey: "KEY",
      hostVerifier: () => true,
      commandTimeout: 1,
      ClientClass: Client,
    }),
  ).rejects.toMatchObject({ code: "SSH_COMMAND_TIMEOUT" });
});
