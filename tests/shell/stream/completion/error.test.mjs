import { expect, jest, test } from "@jest/globals";
import { EventEmitter } from "node:events";
import attachShellStreamError from "../../../../src/shell/stream/completion/error.mjs";

test("cleans up and rejects a stream error", () => {
  const stream = new EventEmitter();
  stream.end = jest.fn();
  const closeStream = jest.fn();
  const reject = jest.fn();
  let settled = false;
  attachShellStreamError(
    stream,
    closeStream,
    () => settled,
    () => (settled = true),
    reject,
  );
  stream.emit("error", Error("broken"));
  expect(settled).toBe(true);
  expect(stream.end).toHaveBeenCalledTimes(1);
  expect(closeStream).toHaveBeenCalledTimes(1);
  expect(reject).toHaveBeenCalledWith(expect.objectContaining({ code: "SSH_SHELL" }));
});

test("ignores a stream error after completion", () => {
  const stream = new EventEmitter();
  stream.end = jest.fn();
  const closeStream = jest.fn();
  const reject = jest.fn();
  attachShellStreamError(stream, closeStream, () => true, jest.fn(), reject);
  stream.emit("error", Error("late"));
  expect(stream.end).not.toHaveBeenCalled();
  expect(closeStream).not.toHaveBeenCalled();
  expect(reject).not.toHaveBeenCalled();
});
