import { expect, test } from "@jest/globals";
import { EventEmitter } from "node:events";
import connect from "../../src/connection/lifecycle/client/connect.mjs";

test("passes terminal settings through the reusable connection API", async () => {
  let transport;
  class PtyShell extends EventEmitter {
    constructor() {
      super();
      transport = this;
    }
    connect() {
      this.emit("ready");
    }
    end() {
      this.emit("close");
    }
    shell(options, callback) {
      this.pty = options;
      callback(null, {
        on() {
          return this;
        },
        close() {},
      });
    }
  }
  const api = await connect({
    host: "router",
    privateKey: "KEY",
    hostVerifier: () => true,
    ClientClass: PtyShell,
  });
  await api.shell({ term: "xterm", cols: 160, rows: 48 });
  expect(transport.pty).toEqual({ term: "xterm", cols: 160, rows: 48 });
  await api.close();
});

test("completes a connected shell stream", async () => {
  class ShellClient {
    once(event, callback) {
      if (event === "ready") this.ready = callback;
      if (event === "close") this.close = callback;
      return this;
    }
    on() {
      return this;
    }
    connect() {
      this.ready();
    }
    end() {
      this.close?.();
    }
    shell(callback) {
      callback(null, {
        on() {
          return this;
        },
        once(event, handler) {
          if (event === "close") queueMicrotask(() => handler(0));
          return this;
        },
        close() {},
        end() {},
      });
    }
  }
  const client = await connect({
    host: "router",
    privateKey: "KEY",
    hostVerifier: () => true,
    ClientClass: ShellClient,
  });
  const session = await client.shell();

  await expect(session.completion).resolves.toMatchObject({ code: 0 });
  session.close();
  await client.close();
});
