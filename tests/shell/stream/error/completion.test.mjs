import { expect, jest, test } from "@jest/globals";
import rejectShellStreamError from "../../../../src/shell/stream/error/completion.mjs";

test("cleans up and normalizes shell stream errors", () => {
  const stream = { close: jest.fn(), end: jest.fn() };
  const closeStream = jest.fn();
  const reject = jest.fn();
  const cause = Error("broken");
  rejectShellStreamError(cause, stream, closeStream, reject);
  expect(stream.end).toHaveBeenCalledTimes(1);
  expect(closeStream).toHaveBeenCalledTimes(1);
  expect(reject).toHaveBeenCalledWith(
    expect.objectContaining({
      code: "SSH_SHELL",
      cause,
      context: { operation: "shell", phase: "stream" },
    }),
  );
});

test("normalizes string errors", () => {
  const reject = jest.fn();
  rejectShellStreamError("broken", {}, undefined, reject);
  expect(reject).toHaveBeenCalledWith(
    expect.objectContaining({ message: "SSH shell error: broken" }),
  );
});
