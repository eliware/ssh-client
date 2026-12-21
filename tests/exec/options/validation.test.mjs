import { expect, test } from "@jest/globals";
import sshExec from "../../../src/exec/runner/pipeline/execute.mjs";
import validateOptions from "../../../src/exec/options/validation.mjs";

test("rejects execution without options", async () => {
  await expect(sshExec()).rejects.toMatchObject({ code: "SSH_INVALID_OPTIONS" });
});

test("validateOptions rejects missing host and commands", () => {
  expect(() => validateOptions({})).toThrow("host and commands[] are required");
});

test("validates environment options through the coordinator", () => {
  const valid = {
    host: "host",
    port: 22,
    commands: ["run"],
    maxOutput: 1,
    connectTimeout: 1,
    commandTimeout: 0,
    env: { FLAG: true, COUNT: 1, NAME: "value" },
    cwd: "safe/path",
    envFallback: "posix",
  };
  expect(() => validateOptions(valid)).not.toThrow();
  const invalid = [
    [{ ...valid, env: null }, "env"],
    [{ ...valid, env: "invalid" }, "env"],
    [{ ...valid, env: [] }, "env"],
    [{ ...valid, env: { "BAD-NAME": "value" } }, "env"],
    [{ ...valid, env: { VALID: {} } }, "env"],
    [{ ...valid, cwd: 1 }, "cwd"],
    [{ ...valid, cwd: "bad;path" }, "cwd"],
    [{ ...valid, envFallback: "invalid" }, "envFallback"],
  ];
  for (const [options, message] of invalid) {
    expect(() => validateOptions(options)).toThrow(message);
  }
});

test.each([
  ["missing host and commands", {}, "SSH_INVALID_OPTIONS"],
  ["empty command list", { host: "x", commands: [] }, "SSH_INVALID_OPTIONS"],
  ["invalid command type", { host: "x", commands: ["run", 1] }, "SSH_INVALID_OPTIONS"],
  ["invalid port", { host: "x", commands: ["run"], port: 0 }, "SSH_INVALID_OPTIONS"],
  ["invalid output limit", { host: "x", commands: ["run"], maxOutput: 0 }, "SSH_INVALID_OPTIONS"],
  [
    "invalid connect timeout",
    { host: "x", commands: ["run"], connectTimeout: 0 },
    "SSH_INVALID_OPTIONS",
  ],
  [
    "invalid command timeout",
    { host: "x", commands: ["run"], commandTimeout: -1 },
    "SSH_INVALID_OPTIONS",
  ],
  [
    "invalid timeout alias",
    { host: "x", commands: ["run"], commandTimeout: 0, timeout: -1 },
    "SSH_INVALID_OPTIONS",
  ],
  [
    "invalid host verifier",
    { host: "x", commands: ["run"], hostVerifier: "invalid" },
    "SSH_INVALID_OPTIONS",
  ],
  [
    "unsafe working directory",
    { host: "x", commands: ["run"], cwd: "safe; whoami" },
    "SSH_INVALID_OPTIONS",
  ],
])("rejects %s through the public API", async (_name, options, code) => {
  await expect(sshExec({ ...options, privateKey: "KEY" })).rejects.toMatchObject({ code });
});

test("reports cancellation through the public API", async () => {
  const controller = new AbortController();
  controller.abort();
  await expect(
    sshExec({ host: "x", commands: ["run"], signal: controller.signal, privateKey: "KEY" }),
  ).rejects.toMatchObject({ code: "SSH_CANCELLED" });
});
