import { expect, test } from "@jest/globals";
import validateShellTimeout from "../../src/shell/validation.mjs";

test("accepts non-negative finite shell timeouts", () => {
  expect(() => validateShellTimeout(0)).not.toThrow();
  expect(() => validateShellTimeout(1000)).not.toThrow();
});

test.each([
  ["negative", -1],
  ["infinite", Number.POSITIVE_INFINITY],
  ["not a number", Number.NaN],
])("rejects a %s shell timeout", (_name, timeout) => {
  expect(() => validateShellTimeout(timeout)).toThrow("shell timeout must be non-negative");
});
