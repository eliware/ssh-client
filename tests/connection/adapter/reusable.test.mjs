import { expect, test } from "@jest/globals";
import createReusableClientAdapter from "../../../src/connection/adapter/reusable.mjs";

test("combines event and operation forwarding", () => {
  const calls = [];
  const client = Object.fromEntries(
    ["on", "removeListener", "once", "emit", "end", "destroy", "exec", "sftp"].map((method) => [
      method,
      (...args) => calls.push([method, args]),
    ]),
  );
  const adapter = createReusableClientAdapter(client);
  adapter.on("ready", () => {});
  adapter.removeListener("ready", () => {});
  adapter.once("close", () => {});
  adapter.emit("ready");
  adapter.end();
  adapter.destroy();
  adapter.exec("run", () => {});
  adapter.sftp(() => {});
  expect(calls.map(([method]) => method)).toEqual([
    "on",
    "removeListener",
    "once",
    "emit",
    "end",
    "destroy",
    "exec",
    "sftp",
  ]);
});
