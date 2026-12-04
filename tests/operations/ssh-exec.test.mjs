import { expect, jest, test } from "@jest/globals";
import { EventEmitter } from "node:events";
import sshExec from "../../src/operations/ssh-exec.mjs";

test("logs a one-shot command without credentials or command text", async () => {
  const logger = Object.fromEntries(
    ["error", "warn", "info", "http", "verbose", "debug", "silly"].map((level) => [
      level,
      jest.fn(),
    ]),
  );
  class Client extends EventEmitter {
    connect() {
      this.emit("ready");
    }
    end() {
      this.emit("close");
    }
    exec(_command, callback) {
      const stream = new EventEmitter();
      stream.stderr = new EventEmitter();
      callback(null, stream);
      queueMicrotask(() => stream.emit("close", 0));
    }
  }

  await expect(
    sshExec({
      host: "router",
      privateKey: "private-secret",
      hostVerifier: () => true,
      commands: ["echo command-secret"],
      ClientClass: Client,
      logger,
    }),
  ).resolves.toMatchObject([{ code: 0 }]);
  expect(logger.http).toHaveBeenCalledWith(
    "SSH command completed",
    expect.objectContaining({ operation: "exec", commandIndex: 1, exitCode: 0 }),
  );
  expect(JSON.stringify(logger.http.mock.calls)).not.toContain("command-secret");
  expect(JSON.stringify(logger.http.mock.calls)).not.toContain("private-secret");
});
