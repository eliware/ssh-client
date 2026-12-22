import { expect, jest, test } from "@jest/globals";
import { EventEmitter } from "node:events";
import completeShellStreamOnClose from "../../../src/shell/stream/close-completion.mjs";

test("reports the exit code and signal once", () => {
  const stream = new EventEmitter();
  const complete = jest.fn();
  completeShellStreamOnClose(stream, complete);
  stream.emit("close", 0, "SIGTERM");
  stream.emit("close", 1);
  expect(complete).toHaveBeenCalledTimes(1);
  expect(complete).toHaveBeenCalledWith({ code: 0, signal: "SIGTERM" });
});

test("uses a null code when the stream has no exit code", () => {
  const stream = new EventEmitter();
  const complete = jest.fn();
  completeShellStreamOnClose(stream, complete);
  stream.emit("close");
  expect(complete).toHaveBeenCalledWith({ code: null, signal: undefined });
});
