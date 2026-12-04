import { expect, jest, test } from "@jest/globals";
import notifyOutputLimit from "../../../../src/exec/commands/output/limit-notification.mjs";

test("notifies once when output becomes truncated", () => {
  const state = { truncated: true };
  const onLimit = jest.fn();
  notifyOutputLimit(false, state, onLimit);
  notifyOutputLimit(true, state, onLimit);
  expect(onLimit).toHaveBeenCalledTimes(1);
});

test("does not notify when output remains within the limit", () => {
  const onLimit = jest.fn();
  notifyOutputLimit(false, { truncated: false }, onLimit);
  expect(onLimit).not.toHaveBeenCalled();
  notifyOutputLimit(false, { truncated: true });
});
