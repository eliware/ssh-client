import { expect, jest, test } from "@jest/globals";
import createCommandFailureSettlement from "../../../../../../src/exec/runner/pipeline/command/settlement/failure.mjs";

test("normalizes a channel failure and updates settlement state", () => {
  let completed = false;
  const context = {
    isSettled: () => false,
    setCommandStarting: jest.fn(),
    finish: jest.fn(),
  };
  const timer = { clear: jest.fn() };
  const fail = createCommandFailureSettlement({
    context,
    timer,
    isCompleted: () => completed,
    markCompleted: () => {
      completed = true;
    },
  });
  const error = Error("channel failure");

  fail(error);

  expect(completed).toBe(true);
  expect(timer.clear).toHaveBeenCalledTimes(1);
  expect(context.setCommandStarting).toHaveBeenCalledWith(false);
  expect(context.finish).toHaveBeenCalledWith(expect.objectContaining({ code: "SSH_EXEC" }));
});

test("ignores failures after command settlement", () => {
  const context = {
    isSettled: () => true,
    setCommandStarting: jest.fn(),
    finish: jest.fn(),
  };
  const timer = { clear: jest.fn() };
  const fail = createCommandFailureSettlement({
    context,
    timer,
    isCompleted: () => false,
    markCompleted: jest.fn(),
  });

  fail(Error("late failure"));

  expect(timer.clear).not.toHaveBeenCalled();
  expect(context.finish).not.toHaveBeenCalled();
});
