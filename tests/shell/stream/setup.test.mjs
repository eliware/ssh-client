import { expect, jest, test } from "@jest/globals";
import createShellSetupHandler from "../../../src/shell/stream/setup.mjs";

function createControl() {
  return {
    isSettled: jest.fn(() => false),
    stop: jest.fn(),
    settle: jest.fn(),
  };
}

test("attaches a shell stream and settles its setup", () => {
  const control = createControl();
  const resolve = jest.fn();
  const stream = {
    on() {
      return this;
    },
    once() {
      return this;
    },
    close() {},
    end() {},
  };
  const handlers = createShellSetupHandler({ control, resolve, reject: jest.fn() });
  handlers.onResult(null, stream);
  expect(resolve).toHaveBeenCalledWith(stream);
  expect(control.settle).toHaveBeenCalledTimes(1);
});

test("rejects setup errors and closes streams that arrive late", () => {
  const control = createControl();
  const reject = jest.fn();
  const handlers = createShellSetupHandler({ control, resolve: jest.fn(), reject });
  handlers.onResult(Error("setup failed"));
  expect(control.stop).toHaveBeenCalledTimes(1);
  const close = jest.fn();
  handlers.onResult(null, { close });
  expect(close).toHaveBeenCalledTimes(1);
  expect(reject).toHaveBeenCalledWith(expect.objectContaining({ code: "SSH_SHELL" }));
});

test("stops on request errors and rejects stream errors once", () => {
  const control = createControl();
  const reject = jest.fn();
  const handlers = createShellSetupHandler({ control, resolve: jest.fn(), reject });
  handlers.onRequestError(Error("request failed"));
  expect(control.stop).toHaveBeenCalledTimes(1);
  handlers.onResult(null, {
    on() {
      return this;
    },
    once() {
      return this;
    },
    close() {},
    end() {},
  });
  expect(reject).toHaveBeenCalledTimes(1);

  const nextControl = createControl();
  const nextReject = jest.fn();
  const streamListeners = new Map();
  const stream = {
    on(event, callback) {
      streamListeners.set(event, [...(streamListeners.get(event) ?? []), callback]);
      return this;
    },
    once() {
      return this;
    },
    close() {},
    end() {},
  };
  const failure = Error("stream failed");
  const nextHandlers = createShellSetupHandler({
    control: nextControl,
    resolve: jest.fn(),
    reject: nextReject,
    onInput: () => streamListeners.get("error").forEach((listener) => listener(failure)),
  });
  nextHandlers.onResult(null, stream);
  streamListeners.get("error").forEach((listener) => listener(Error("late error")));
  expect(nextReject).toHaveBeenCalledTimes(1);
  expect(nextReject).toHaveBeenCalledWith(failure);
});

test("closes streams when setup control has already settled", () => {
  const control = createControl();
  control.isSettled.mockReturnValue(true);
  const close = jest.fn();
  const handlers = createShellSetupHandler({
    control,
    resolve: jest.fn(),
    reject: jest.fn(),
  });
  handlers.onResult(null, { close });
  expect(close).toHaveBeenCalledTimes(1);
});

test("settles setup and closes a stream when attachment fails", () => {
  const control = createControl();
  const reject = jest.fn();
  const close = jest.fn();
  const handlers = createShellSetupHandler({ control, resolve: jest.fn(), reject });
  handlers.onResult(null, {
    on() {
      throw Error("attach failed");
    },
    close,
  });
  expect(close).toHaveBeenCalledTimes(1);
  expect(control.settle).toHaveBeenCalledTimes(1);
  expect(reject).toHaveBeenCalledWith(expect.objectContaining({ message: "attach failed" }));
  const lateClose = jest.fn();
  handlers.onResult(null, { close: lateClose });
  expect(lateClose).toHaveBeenCalledTimes(1);
  expect(reject).toHaveBeenCalledTimes(1);
});
