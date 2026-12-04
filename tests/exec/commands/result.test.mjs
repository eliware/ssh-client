import { afterEach, beforeEach, expect, jest, test } from "@jest/globals";
import createCommandResult from "../../../src/exec/commands/result.mjs";

beforeEach(() => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date("2026-10-17T12:00:00.000Z"));
});
afterEach(() => jest.useRealTimers());

test("creates a normalized command result from exit and close state", () => {
  const result = createCommandResult({
    command: "run",
    stdout: "out",
    stderr: "err",
    merged: "out\nerr",
    maxOutput: 100,
    truncated: false,
    exitCode: undefined,
    closeCode: 0,
    exitSignal: undefined,
    closeSignal: "TERM",
    started: Date.now() - 5,
  });
  expect(result).toMatchObject({
    command: "run",
    stdout: "out",
    stderr: "err",
    code: 0,
    signal: "TERM",
    truncated: false,
  });
  expect(result.duration).toBeGreaterThanOrEqual(0);
});
