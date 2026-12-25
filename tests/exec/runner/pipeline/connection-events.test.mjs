import { expect, jest, test } from "@jest/globals";
import createExecutionConnectionEvents from "../../../../src/exec/runner/pipeline/connection-events.mjs";
import sshExec from "../../../../src/exec/runner/pipeline/execute.mjs";

test("normalizes connection errors", () => {
  const finish = jest.fn();
  const state = { closed: false, deferred: false };
  const events = createExecutionConnectionEvents({
    getConn: () => ({ end: jest.fn() }),
    finish,
    isEnded: () => false,
    isSettled: () => false,
    setTransportClosed: (value) => {
      state.closed = value;
    },
    isCommandStarting: () => true,
    isCloseDeferred: () => state.deferred,
    deferClose: () => {
      state.deferred = true;
    },
  });
  events.onError(Error("network"));
  expect(finish).toHaveBeenCalledWith(expect.objectContaining({ code: "SSH_CONNECTION" }));
});

test("rejects a close during command setup when the channel callback never arrives", async () => {
  jest.useFakeTimers();
  try {
    const finish = jest.fn();
    let deferred = false;
    const events = createExecutionConnectionEvents({
      getConn: () => undefined,
      finish,
      isEnded: () => false,
      isSettled: () => false,
      setTransportClosed: jest.fn(),
      isCommandStarting: () => true,
      isCloseDeferred: () => deferred,
      deferClose: () => {
        deferred = true;
      },
    });
    events.onClosed();
    expect(finish).not.toHaveBeenCalled();
    await jest.runAllTimersAsync();
    expect(finish).toHaveBeenCalledTimes(1);
    expect(finish).toHaveBeenCalledWith(expect.objectContaining({ code: "SSH_CONNECTION" }));
  } finally {
    jest.useRealTimers();
  }
});

test("ends an unexpectedly closed idle connection", () => {
  const finish = jest.fn();
  const end = jest.fn();
  const events = createExecutionConnectionEvents({
    getConn: () => ({ end }),
    finish,
    isEnded: () => false,
    isSettled: () => false,
    setTransportClosed: jest.fn(),
    isCommandStarting: () => false,
    isCloseDeferred: () => false,
    deferClose: jest.fn(),
  });
  events.onClosed();
  expect(end).toHaveBeenCalled();
  expect(finish).toHaveBeenCalled();
});

test("ignores connection events after the command ends or settles", () => {
  const finish = jest.fn();
  const ended = createExecutionConnectionEvents({
    getConn: jest.fn(),
    finish,
    isEnded: () => true,
    isSettled: () => false,
    setTransportClosed: jest.fn(),
    isCommandStarting: () => false,
    isCloseDeferred: () => false,
    deferClose: jest.fn(),
  });
  ended.onError(Error("late error"));
  ended.onClosed();

  const settled = createExecutionConnectionEvents({
    getConn: jest.fn(),
    finish,
    isEnded: () => false,
    isSettled: () => true,
    setTransportClosed: jest.fn(),
    isCommandStarting: () => false,
    isCloseDeferred: () => false,
    deferClose: jest.fn(),
  });
  settled.onError(Error("late error"));
  expect(finish).not.toHaveBeenCalled();
});

test("handles settled stream and transport events", async () => {
  let error;
  class CompletedClient {
    on(event, fn) {
      if (event === "ready") this.ready = fn;
      return this;
    }
    connect() {
      this.ready();
    }
    end() {}
    exec(_, callback) {
      callback(null, {
        on(event, fn) {
          if (event === "close") fn(0);
          if (event === "error") error = fn;
          return this;
        },
      });
    }
  }
  await expect(
    sshExec({
      host: "x",
      commands: ["x"],
      privateKey: "KEY",
      hostVerifier: () => true,
      ClientClass: CompletedClient,
    }),
  ).resolves.toHaveLength(1);
  error?.(Error("late stream error"));
  let connection;
  class SettledClient {
    constructor() {
      connection = this;
    }
    on(event, fn) {
      this.handlers ??= {};
      this.handlers[event] = fn;
      return this;
    }
    connect() {
      this.handlers.ready();
    }
    end() {}
  }
  await expect(
    sshExec({
      host: "x",
      commands: [],
      privateKey: "KEY",
      hostVerifier: () => true,
      ClientClass: SettledClient,
    }),
  ).resolves.toEqual([]);
  connection.handlers.error({ level: "other", message: "late" });
  class NeverReady {
    on() {
      return this;
    }
    connect() {}
    end() {}
  }
  await expect(
    sshExec({
      host: "x",
      commands: [],
      privateKey: "KEY",
      hostVerifier: () => true,
      connectTimeout: 1,
      ClientClass: NeverReady,
    }),
  ).rejects.toMatchObject({ code: "SSH_TIMEOUT" });
});
test("ignores duplicate ready notifications and destroys failed cleanup", async () => {
  class DuplicateReady {
    on(event, fn) {
      if (event === "ready") this.ready = fn;
      return this;
    }
    connect() {
      this.ready();
      this.ready();
    }
    end() {}
  }
  await expect(
    sshExec({
      host: "x",
      commands: [],
      privateKey: "KEY",
      hostVerifier: () => true,
      ClientClass: DuplicateReady,
    }),
  ).resolves.toEqual([]);
  class FailedCleanup {
    on(event, fn) {
      if (event === "ready") this.ready = fn;
      return this;
    }
    connect() {
      this.ready();
    }
    end() {
      throw Error("already closed");
    }
    destroy = jest.fn();
    exec() {
      throw Error("exec");
    }
  }
  await expect(
    sshExec({
      host: "x",
      commands: ["x"],
      privateKey: "KEY",
      hostVerifier: () => true,
      ClientClass: FailedCleanup,
    }),
  ).rejects.toMatchObject({ code: "SSH_EXEC" });
});
test("ends the transport when execution fails before cleanup", async () => {
  class ErrorClient {
    on(event, fn) {
      if (event === "ready") this.ready = fn;
      return this;
    }
    connect() {
      this.ready();
    }
    end = jest.fn();
    exec(_, callback) {
      callback(Error("exec"));
    }
  }
  const client = new ErrorClient();
  await expect(
    sshExec({
      host: "x",
      commands: ["x"],
      privateKey: "KEY",
      hostVerifier: () => true,
      keepAlive: false,
      ClientClass: class extends ErrorClient {
        constructor() {
          super();
          client.end = this.end;
        }
      },
    }),
  ).rejects.toMatchObject({ code: "SSH_EXEC" });
  expect(client.end).toHaveBeenCalled();
});
test("ignores a repeated connection close after settlement", async () => {
  class DoubleClose {
    on(event, fn) {
      this.handlers ??= {};
      this.handlers[event] = fn;
      return this;
    }
    connect() {
      this.handlers.ready();
    }
    end() {}
    exec() {
      this.handlers.close();
      this.handlers.close();
    }
  }
  await expect(
    sshExec({
      host: "x",
      commands: ["x"],
      privateKey: "KEY",
      hostVerifier: () => true,
      ClientClass: DoubleClose,
    }),
  ).rejects.toMatchObject({ code: "SSH_CONNECTION" });
});
