import { expect, jest, test } from "@jest/globals";
import createTransferControl from "../../../src/transfer/session/control.mjs";

test("settles a transfer result and closes its SFTP session", async () => {
  const handle = { end: jest.fn() };
  const resolve = jest.fn();
  const reject = jest.fn();
  const control = createTransferControl({
    timeout: 0,
    operation: "upload",
    resolve,
    reject,
  });
  control.setSftp(handle);
  control.finish(undefined, "done");
  expect(control.isSettled()).toBe(true);
  expect(handle.end).toHaveBeenCalledTimes(1);
  expect(resolve).toHaveBeenCalledWith("done");
  expect(reject).not.toHaveBeenCalled();
});

test("ignores repeated settlement attempts", () => {
  const resolve = jest.fn();
  const reject = jest.fn();
  const control = createTransferControl({ timeout: 0, operation: "download", resolve, reject });
  control.finish(undefined, "done");
  control.finish(Error("late"));
  expect(resolve).toHaveBeenCalledTimes(1);
  expect(reject).not.toHaveBeenCalled();
});

test("coordinates cancellation with SFTP cleanup", async () => {
  const controller = new AbortController();
  const handle = { end: jest.fn() };
  const rejected = new Promise((_resolve, reject) => {
    const control = createTransferControl({
      signal: controller.signal,
      timeout: 0,
      operation: "upload",
      resolve: jest.fn(),
      reject,
    });
    control.setSftp(handle);
  });
  const rejection = expect(rejected).rejects.toMatchObject({ code: "SSH_CANCELLED" });
  controller.abort();
  await rejection;
  expect(handle.end).toHaveBeenCalledTimes(1);
});
