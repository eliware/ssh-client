import { expect, test } from "@jest/globals";
import appendOutput from "../../../../src/exec/commands/output/append.mjs";

function createState() {
  return {
    stdout: "",
    stderr: "",
    merged: "",
    stdoutBytes: 0,
    stderrBytes: 0,
    truncated: false,
  };
}

test("accumulates stdout up to its remaining byte budget", () => {
  const state = createState();
  const usage = appendOutput(state, "stdout", "hello", 3);

  expect(state.stdout).toBe("hel");
  expect(state.merged).toBe("hel");
  expect(state.stdoutBytes).toBe(3);
  expect(usage).toEqual({ chunkBytes: 5, consumed: 3 });
});

test("accumulates stderr output and tracks its byte count", () => {
  const state = createState();
  appendOutput(state, "stderr", "error", 10);

  expect(state.stderr).toBe("error");
  expect(state.stderrBytes).toBe(5);
  expect(state.merged).toBe("error");
});

test("does not split a multibyte character", () => {
  const state = createState();
  const usage = appendOutput(state, "stdout", "€", 2);

  expect(state.stdout).toBe("");
  expect(state.stdoutBytes).toBe(0);
  expect(usage).toEqual({ chunkBytes: 3, consumed: 0 });
});
