import { expect, jest, test } from "@jest/globals";
import invokeCommand from "../../../../../../src/exec/runner/pipeline/command/settlement/invocation.mjs";

test("invokes the command and clears its starting state", () => {
  const context = { setCommandStarting: jest.fn() };
  const invocation = jest.fn();
  const done = jest.fn();
  const timer = { clear: jest.fn() };

  invokeCommand({ invocation, done, fail: jest.fn(), isCompleted: () => false, timer, context });

  expect(invocation).toHaveBeenCalledWith(done);
  expect(context.setCommandStarting).toHaveBeenCalledWith(false);
  expect(timer.clear).not.toHaveBeenCalled();
});

test("settles synchronous invocation failures", () => {
  let completed = false;
  const context = { setCommandStarting: jest.fn() };
  const fail = jest.fn(() => {
    completed = true;
  });
  const error = Error("invoke failed");
  const timer = { clear: jest.fn() };

  invokeCommand({
    invocation: () => {
      throw error;
    },
    done: jest.fn(),
    fail,
    isCompleted: () => completed,
    timer,
    context,
  });

  expect(fail).toHaveBeenCalledWith(error);
  expect(timer.clear).toHaveBeenCalledTimes(1);
  expect(context.setCommandStarting).toHaveBeenCalledWith(false);
});
