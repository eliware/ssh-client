import { expect, jest, test } from "@jest/globals";
import createShellStreamErrorHandler from "../../../../src/shell/stream/error/handler.mjs";

test("settles and rejects on the first stream error", () => {
  let settled = false;
  const reject = jest.fn();
  const handleError = createShellStreamErrorHandler({
    isSettled: () => settled,
    settle: () => {
      settled = true;
    },
    reject,
  });
  const error = Error("stream failed");
  handleError(error);
  handleError(Error("late failure"));
  expect(reject).toHaveBeenCalledTimes(1);
  expect(reject).toHaveBeenCalledWith(error);
});

test("ignores stream errors after setup settles", () => {
  const reject = jest.fn();
  createShellStreamErrorHandler({ isSettled: () => true, settle: jest.fn(), reject })(
    Error("late"),
  );
  expect(reject).not.toHaveBeenCalled();
});
