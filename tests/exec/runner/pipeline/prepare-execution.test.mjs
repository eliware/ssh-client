import { expect, jest, test } from "@jest/globals";
import prepareExecutionWithCancellation from "../../../../src/exec/runner/pipeline/prepare-execution.mjs";

test("rejects an operation cancelled before preparation", async () => {
  const controller = new AbortController();
  controller.abort();
  await expect(
    prepareExecutionWithCancellation({ signal: controller.signal }),
  ).rejects.toMatchObject({
    code: "SSH_CANCELLED",
  });
});

test("rejects when cancellation arrives during preparation", async () => {
  let abortHandler;
  let reads = 0;
  const signal = {
    get aborted() {
      reads += 1;
      if (reads === 2) abortHandler();
      return false;
    },
    addEventListener(_event, callback) {
      abortHandler = callback;
    },
    removeEventListener() {},
  };
  await expect(
    prepareExecutionWithCancellation({
      host: "router",
      commands: [],
      privateKey: "KEY",
      hostVerifier: () => true,
      ClientClass: class {},
      signal,
    }),
  ).rejects.toMatchObject({ code: "SSH_CANCELLED" });
});

test("removes the cancellation listener when preparation fails", async () => {
  let listener;
  const removeEventListener = jest.fn();
  const signal = {
    aborted: false,
    addEventListener: jest.fn((_event, callback) => {
      listener = callback;
    }),
    removeEventListener,
  };

  await expect(
    prepareExecutionWithCancellation({
      host: "router",
      commands: "invalid",
      privateKey: "KEY",
      hostVerifier: () => true,
      signal,
    }),
  ).rejects.toMatchObject({ code: "SSH_INVALID_OPTIONS" });

  expect(signal.addEventListener).toHaveBeenCalledWith("abort", listener, { once: true });
  expect(removeEventListener).toHaveBeenCalledWith("abort", listener);
});

test("removes the cancellation listener after successful preparation", async () => {
  let listener;
  const removeEventListener = jest.fn();
  const signal = {
    aborted: false,
    addEventListener: jest.fn((_event, callback) => {
      listener = callback;
    }),
    removeEventListener,
  };

  await expect(
    prepareExecutionWithCancellation({
      host: "router",
      commands: [],
      privateKey: "KEY",
      hostVerifier: () => true,
      ClientClass: class {},
      signal,
    }),
  ).resolves.toMatchObject({ host: "router" });

  expect(signal.addEventListener).toHaveBeenCalledWith("abort", listener, { once: true });
  expect(removeEventListener).toHaveBeenCalledWith("abort", listener);
});
