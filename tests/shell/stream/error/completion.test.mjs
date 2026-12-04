import { expect, jest, test } from "@jest/globals";
import rejectShellStreamError from "../../../../src/shell/stream/error/completion.mjs";

test("settles and cleans up shell stream errors", () => {
  let settled = false;
  const stream = { close: jest.fn(), end: jest.fn() };
  const closeStream = jest.fn();
  const reject = jest.fn();
  const cause = Error("broken");
  const settle = () => {
    settled = true;
  };
  rejectShellStreamError(cause, stream, closeStream, () => settled, settle, reject);
  rejectShellStreamError(Error("late"), stream, closeStream, () => settled, settle, reject);
  expect(stream.end).toHaveBeenCalledTimes(1);
  expect(closeStream).toHaveBeenCalledTimes(1);
  expect(reject).toHaveBeenCalledTimes(1);
  expect(reject.mock.calls[0][0]).toBeInstanceOf(Error);
});
