import { expect, test } from "@jest/globals";
import validateShellPty from "../../../src/shell/validate/pty.mjs";

test("accepts terminal dimensions", () => {
  expect(() => validateShellPty({ term: "xterm", cols: 80, rows: 24 })).not.toThrow();
});

test("rejects invalid terminal dimensions", () => {
  expect(() => validateShellPty({ cols: 0 })).toThrow("shell cols");
});
