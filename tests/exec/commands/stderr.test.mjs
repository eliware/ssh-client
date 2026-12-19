import { expect, jest, test } from "@jest/globals";
import attachStderr from "../../../src/exec/commands/stderr.mjs";

test("attaches stderr data and error handlers", () => {
  const handlers = {};
  const stderr = { on: (event, handler) => (handlers[event] = handler) };
  const output = { add: jest.fn() };
  const onError = jest.fn();
  attachStderr(stderr, output, onError);
  handlers.data("err");
  handlers.error("failure");
  expect(output.add).toHaveBeenCalledWith("stderr", "err");
  expect(onError).toHaveBeenCalledWith("failure");
});

test("accepts a missing stderr stream", () => {
  expect(attachStderr(undefined, {}, undefined)).toBeUndefined();
});
