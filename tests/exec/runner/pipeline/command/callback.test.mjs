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

test("ignores synchronous invocation errors after settlement", () => {
  const context = makeContext({ isSettled: () => true });
  const callback = createCommandCallback({ context, command: "run", output: {}, started: 0 });
  callback.invoke(() => {
    throw Error("late invocation error");
  });
  expect(context.finish).not.toHaveBeenCalled();
});
