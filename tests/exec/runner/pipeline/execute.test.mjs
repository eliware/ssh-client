import { expect, jest, test } from "@jest/globals";
import { EventEmitter } from "node:events";
import outputBranches from "../../../../test-fixtures/exec/runner/pipeline/output-branches.mjs";
import sshExec from "../../../../src/exec/runner/pipeline/execute.mjs";

const trustedHost = { hostVerifier: () => true };

test("maps pipeline output and result metadata", async () => {
  class OutputClient {
    on(event, fn) {
      this.handlers ??= {};
      this.handlers[event] = fn;
    }
    connect() {
      this.handlers.ready();
    }
    end() {}
    exec(_, callback) {
      callback(null, {
        on(event, fn) {
          if (event === "exit") fn(7, "TERM");
          if (event === "close") queueMicrotask(() => fn(7, "TERM"));
          if (event === "data") {
            fn("abcdef");
            fn("abcdef");
            fn("abcdef");
          }
          return this;
        },
        stderr: {
          on(event, fn) {
            if (event === "data") fn("err");
            return this;
          },
        },
        close() {},
      });
    }
  }
  await expect(
    sshExec({
      host: "x",
      commands: ["run"],
      privateKey: "KEY",
      ...trustedHost,
      maxOutput: 3,
      ClientClass: OutputClient,
    }),
  ).resolves.toMatchObject([{ stdout: "abc", truncated: true, code: 7, signal: "TERM" }]);
});

test("rejects execution without options", async () => {
  await expect(sshExec()).rejects.toMatchObject({ code: "SSH_INVALID_OPTIONS" });
});

test("returns output from a mocked SSH command", async () => {
  class Client {
    on(event, callback) {
      this.handlers ??= {};
      this.handlers[event] = callback;
      return this;
    }
    connect() {
      this.handlers.ready();
      this.handlers.ready();
    }
    end() {}
    exec(_command, callback) {
      callback(null, {
        on(event, handler) {
          if (event === "data") handler("ok");
          if (event === "close") handler(0);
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
  await expect(
    sshExec({
      host: "router",
      commands: ["true"],
      privateKey: "KEY",
      ...trustedHost,
      ClientClass: Client,
    }),
  ).resolves.toMatchObject([{ stdout: "ok", code: 0 }]);
});

test("caps pipeline output at maxOutput", async () => {
  class ClientMock {
    on(event, callback) {
      if (event === "ready") this.ready = callback;
      return this;
    }
    connect() {
      this.ready();
      return this;
    }
    exec(_command, callback) {
      const stream = {
        on(event, handler) {
          if (event === "data") {
            handler("123456");
            handler("abcdef");
          }
          if (event === "close") handler(0);
          return this;
        },
        stderr: {
          on(event, handler) {
            if (event === "data") handler("abcdef");
            return this;
          },
        },
      };
      callback(null, stream);
    }
    end() {}
  }
  const [result] = await sshExec({
    host: "x",
    commands: ["out"],
    privateKey: "KEY",
    ...trustedHost,
    maxOutput: 4,
    ClientClass: ClientMock,
  });
  expect(result.result.length).toBeLessThanOrEqual(4);
});

test("returns a partial result when the output limit closes a silent channel", async () => {
  class ClientMock {
    on(event, callback) {
      if (event === "ready") this.ready = callback;
      return this;
    }
    connect() {
      this.ready();
      return this;
    }
    exec(_command, callback) {
      const stream = new EventEmitter();
      stream.stderr = new EventEmitter();
      stream.close = jest.fn();
      callback(null, stream);
      stream.emit("data", "12345");
    }
    end() {}
  }
  const [result] = await sshExec({
    host: "x",
    commands: ["out"],
    privateKey: "KEY",
    ...trustedHost,
    maxOutput: 4,
    ClientClass: ClientMock,
  });
  expect(result).toMatchObject({ stdout: "1234", truncated: true, code: null });
});

test("covers channel output limits and stderr failures", outputBranches);

test("loads a private key path for an execution", async () => {
  const fsLib = { readFile: jest.fn().mockResolvedValue("KEY") };
  class Client {
    on(event, callback) {
      if (event === "ready") this.ready = callback;
      return this;
    }
    connect() {
      this.ready();
    }
    end() {}
  }
  await expect(
    sshExec({
      host: "router",
      commands: [],
      privateKeyPath: "/key",
      ...trustedHost,
      fsLib,
      ClientClass: Client,
    }),
  ).resolves.toEqual([]);
  expect(fsLib.readFile).toHaveBeenCalledWith("/key", "utf8");
});

test("covers connection errors and cleanup failures through execution", async () => {
  const execute = (ClientClass, commands = []) =>
    sshExec({ host: "x", commands, privateKey: "KEY", ...trustedHost, ClientClass });
  class FailingClient {
    on(event, fn) {
      this.handlers ??= {};
      this.handlers[event] = fn;
    }
    connect() {
      this.handlers.ready();
    }
    end() {}
    exec() {
      throw {};
    }
  }
  await expect(execute(FailingClient, ["x"])).rejects.toMatchObject({ code: "SSH_EXEC" });
  class ErrorClient {
    on(event, fn) {
      this.handlers ??= {};
      this.handlers[event] = fn;
      return this;
    }
    connect() {
      this.handlers.error({ level: "other" });
    }
    end() {}
  }
  await expect(execute(ErrorClient)).rejects.toMatchObject({ code: "SSH_CONNECTION" });
  class CleanupClient {
    constructor() {
      this.destroy = jest.fn();
    }
    on(event, handler) {
      if (event === "ready") this.ready = handler;
      return this;
    }
    connect() {
      this.ready();
    }
    end() {
      throw Error("already closed");
    }
  }
  const client = new CleanupClient();
  await expect(
    sshExec({
      host: "x",
      commands: [],
      privateKey: "KEY",
      ...trustedHost,
      ClientClass: class extends CleanupClient {
        constructor() {
          super();
          client.destroy = this.destroy;
        }
      },
    }),
  ).resolves.toEqual([]);
  expect(client.destroy).toHaveBeenCalled();
});

test("reports a remote command timeout through the execution pipeline", async () => {
  class Client {
    on(event, callback) {
      if (event === "ready") this.ready = callback;
      return this;
    }
    connect() {
      this.ready();
    }
    end() {}
    exec(_command, callback) {
      callback(null, {
        close() {},
        on() {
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
  await expect(
    sshExec({
      host: "x",
      commands: ["hang"],
      privateKey: "KEY",
      hostVerifier: () => true,
      commandTimeout: 1,
      ClientClass: Client,
    }),
  ).rejects.toMatchObject({ code: "SSH_COMMAND_TIMEOUT" });
});
