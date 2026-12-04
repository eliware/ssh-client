import { expect, jest } from "@jest/globals";
import sshExec from "../../../../src/exec/runner/pipeline/execute.mjs";

export default async function outputBranches() {
  jest.useFakeTimers();
  try {
    let streamHandlers;
    let stderrHandlers;
    let callback;
    class BranchClient {
      on(event, fn) {
        this.handlers ??= {};
        this.handlers[event] = fn;
        return this;
      }
      connect() {
        this.handlers.ready();
      }
      end() {}
      exec(_, cb) {
        callback = cb;
        streamHandlers = {};
        stderrHandlers = {};
        cb(null, {
          on(event, fn) {
            streamHandlers[event] = fn;
            return this;
          },
          stderr: {
            on(event, fn) {
              stderrHandlers[event] = fn;
              return this;
            },
          },
          close: jest.fn(),
        });
      }
    }
    const trustedHost = { hostVerifier: () => true };
    const running = sshExec({
      host: "x",
      commands: ["x"],
      privateKey: "KEY",
      ...trustedHost,
      maxOutput: 1,
      ClientClass: BranchClient,
    });
    await jest.runAllTimersAsync();
    streamHandlers.data(Buffer.from("x"));
    streamHandlers.data(Buffer.from("late"));
    streamHandlers.close();
    await expect(running).resolves.toMatchObject([{ truncated: true }]);
    const failed = sshExec({
      host: "x",
      commands: ["x"],
      privateKey: "KEY",
      ...trustedHost,
      ClientClass: BranchClient,
    });
    await jest.runAllTimersAsync();
    stderrHandlers.error({});
    await expect(failed).rejects.toMatchObject({ code: "SSH_EXEC" });
    callback?.(null, { close: jest.fn() });
  } finally {
    jest.useRealTimers();
  }
}
