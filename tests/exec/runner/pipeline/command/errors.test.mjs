import { expect, jest, test } from "@jest/globals";
import settleCommandError from "../../../../../src/exec/runner/pipeline/command/errors.mjs";

test("settles command and stderr errors once", () => {
  const context = { finish: jest.fn(), clearActiveTimer: jest.fn() };
  const mark = jest.fn();
  settleCommandError("command", context, Error("x"), undefined, () => false, mark);
  settleCommandError("stderr", context, Error("y"), undefined, () => false, mark);
  expect(context.finish).toHaveBeenCalledTimes(2);
});
test("ignores errors after completion", () => {
  const context = { finish: jest.fn(), clearActiveTimer: jest.fn() };
  settleCommandError("command", context, Error("x"), undefined, () => true, jest.fn());
  settleCommandError("stderr", context, Error("y"), undefined, () => true, jest.fn());
  expect(context.finish).not.toHaveBeenCalled();
});
