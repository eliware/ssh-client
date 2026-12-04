import { expect, test } from "@jest/globals";
import connect from "../../../../src/connection/lifecycle/client/connect.mjs";

test("rejects missing connection options and opens a reusable client", async () => {
  await expect(connect()).rejects.toMatchObject({ code: "SSH_INVALID_OPTIONS" });
  class Client {
    once(event, callback) {
      this.handlers ??= {};
      this.handlers[event] = callback;
      return this;
    }
    on(event, callback) {
      this.handlers ??= {};
      this.handlers[event] = callback;
      return this;
    }
    connect() {
      this.handlers.ready();
    }
    end() {
      this.handlers.close?.();
    }
  }
  const client = await connect({
    host: "router",
    privateKey: "KEY",
    hostVerifier: () => true,
    ClientClass: Client,
  });
  expect(client.state).toBe("open");
  await client.close();
  expect(client.state).toBe("closed");
});

test("executes a command through the reusable connection adapter", async () => {
  class Client {
    constructor() {
      this.handlers = {};
    }
    once(event, callback) {
      this.handlers[event] = callback;
      if (event === "ready") queueMicrotask(callback);
      return this;
    }
    on(event, callback) {
      this.handlers[event] = callback;
      return this;
    }
    emit(event, ...args) {
      this.handlers[event]?.(...args);
      return this;
    }
    removeListener(event) {
      delete this.handlers[event];
      return this;
    }
    connect() {}
    end() {
      this.handlers.close?.();
    }
    destroy() {}
    exec(_command, callback) {
      callback(null, {
        on(event, handler) {
          if (event === "close") queueMicrotask(() => handler(0));
          return this;
        },
        stderr: {
          on() {
            return this;
          },
        },
      });
    }
  }
  const client = await connect({
    host: "router",
    privateKey: "KEY",
    hostVerifier: () => true,
    ClientClass: Client,
  });
  await expect(client.exec(["true"], { timeout: 100 })).resolves.toHaveLength(1);
  await client.close();
});

test("rejects close when the transport emits a shutdown error", async () => {
  class ErrorOnClose {
    once(event, fn) {
      this.handlers ??= {};
      this.handlers[event] = fn;
      if (event === "ready") queueMicrotask(fn);
      return this;
    }
    connect() {}
    end() {
      this.handlers.error(Error("shutdown"));
    }
  }
  const client = await connect({
    host: "router",
    privateKey: "KEY",
    hostVerifier: () => true,
    ClientClass: ErrorOnClose,
  });
  await expect(client.close()).rejects.toMatchObject({ code: "SSH_CONNECTION" });
  expect(client.state).toBe("closed");
});

test("forces close fallback when destroy is unavailable", async () => {
  class StuckClient {
    once(event, callback) {
      if (event === "ready") queueMicrotask(callback);
      return this;
    }
    connect() {}
    end() {}
  }
  const client = await connect({
    host: "router",
    privateKey: "KEY",
    hostVerifier: () => true,
    ClientClass: StuckClient,
  });
  await expect(client.close()).resolves.toBeUndefined();
  expect(client.state).toBe("closed");
});
