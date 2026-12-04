import { expect, test } from "@jest/globals";
import validateShellOptions from "../../../src/shell/validate/options.mjs";

test("validates shell timeout and terminal settings", () => {
  expect(() =>
    validateShellOptions({ timeout: 10, term: "xterm", cols: 80, rows: 24 }),
  ).not.toThrow();
  expect(() => validateShellOptions({ timeout: -1 })).toThrow("shell timeout");
  expect(() => validateShellOptions({ timeout: 0, cols: 0 })).toThrow("shell cols");
});
