import { expect, jest, test } from "@jest/globals";
import createCommandCallback from "../../../../../src/exec/runner/pipeline/command/callback.mjs";

function makeContext(overrides = {}) {
  return {
    commandTimeout: 0,
    keepAlive: false,
    conn: { end: jest.fn() },
    isSettled: () => false,
    setActiveTimer: jest.fn(),
    setCommandStarting: jest.fn(),
    clearActiveTimer: jest.fn(),
    finish: jest.fn(),
    ...overrides,
  };
}

test("closes a late command stream after the operation settles", () => {
  const context = makeContext({ isSettled: () => true });
  const close = jest.fn();
  const callback = createCommandCallback({ context, command: "run", output: {}, started: 0 });
  callback.done(null, { close });
  expect(close).toHaveBeenCalledTimes(1);
  expect(context.setCommandStarting).toHaveBeenCalledWith(false);
});

test("normalizes callback and synchronous invocation errors", () => {
  const callbackErrorContext = makeContext();
  const callbackError = createCommandCallback({
    context: callbackErrorContext,
    command: "run",
    output: {},
    started: 0,
  });
  callbackError.invoke((done) => done(Error("callback")));
  expect(callbackErrorContext.finish).toHaveBeenCalledWith(
    expect.objectContaining({ code: "SSH_EXEC" }),
  );

  const invocationErrorContext = makeContext();
  const invocationError = createCommandCallback({
    context: invocationErrorContext,
    command: "run",
    output: {},
    started: 0,
  });
  invocationError.invoke(() => {
    throw Error("invoke");
  });
  expect(invocationErrorContext.finish).toHaveBeenCalledWith(
    expect.objectContaining({ message: "SSH exec error: invoke", code: "SSH_EXEC" }),
  );
});

test("closes late streams after a command timeout", () => {
  jest.useFakeTimers();
  try {
    const context = makeContext({ commandTimeout: 5 });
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

test("clears the command timer after the command channel closes", async () => {
  const context = makeContext({ results: [], maxOutput: 100 });
  const listeners = new Map();
  const callback = createCommandCallback({
    context,
    command: "run",
    output: { stdout: "", stderr: "", merged: "", truncated: false },
    started: 0,
    next: jest.fn(),
  });
  callback.done(null, {
    on: (event, handler) => listeners.set(event, handler),
    stderr: { on: () => {} },
  });
  listeners.get("close")(0);
  await Promise.resolve();
  expect(context.clearActiveTimer).toHaveBeenCalledTimes(1);
});

test("ignores synchronous invocation errors after settlement", () => {
  const context = makeContext({ isSettled: () => true });
  const callback = createCommandCallback({ context, command: "run", output: {}, started: 0 });
  callback.invoke(() => {
    throw Error("late invocation error");
  });
  expect(context.finish).not.toHaveBeenCalled();
});
