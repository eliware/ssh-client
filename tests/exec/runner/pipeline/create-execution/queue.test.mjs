import { expect, jest, test } from "@jest/globals";
import createExecutionQueue from "../../../../../src/exec/runner/pipeline/create-execution/queue.mjs";

test("wires execution state into the command queue", async () => {
  const listeners = new Map();
  let invoked;
  const stream = {
    on(event, callback) {
      listeners.set(event, callback);
      return this;
    },
    stderr: { on() {} },
    close() {},
  };
  const state = {
    conn: {
      exec(command, callback) {
        invoked = command;
        callback(null, stream);
      },
    },
    results: [],
    settled: false,
    transportClosed: false,
  };
  const finish = jest.fn();
  const queue = createExecutionQueue(
    { commands: ["run"], maxOutput: 20, commandTimeout: 0, keepAlive: false },
    state,
    finish,
  );
  queue();
  expect(invoked).toBe("run");
  expect(state.commandStarting).toBe(false);
  listeners.get("data")("ok");
  listeners.get("close")(0);
  await Promise.resolve();
  expect(state.results[0]).toMatchObject({ command: "run", stdout: "ok", code: 0 });
  expect(finish).toHaveBeenCalledTimes(1);
});
