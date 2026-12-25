import { expect, jest, test } from "@jest/globals";
import { EventEmitter } from "node:events";
import attachShellStreamClose from "../../../../src/shell/stream/completion/close.mjs";

test("reports the exit code and signal on close", () => {
  const stream = new EventEmitter();
  const complete = jest.fn();
  attachShellStreamClose(stream, complete);
  stream.emit("close", 0, "SIGTERM");
  expect(complete).toHaveBeenCalledWith({ code: 0, signal: "SIGTERM" });
});

test("uses a null code when the stream has no exit code", () => {
  const stream = new EventEmitter();
  const complete = jest.fn();
  attachShellStreamClose(stream, complete);
  stream.emit("close");
  expect(complete).toHaveBeenCalledWith({ code: null, signal: undefined });
});
