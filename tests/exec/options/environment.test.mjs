import { expect, test } from "@jest/globals";
import validateEnvironment from "../../../src/exec/options/environment.mjs";

test("validates environment values, working directory, and fallback shell", () => {
  expect(() =>
    validateEnvironment({
      env: { FLAG: true, COUNT: 1, NAME: "value" },
      cwd: "safe/path",
      envFallback: "posix",
    }),
  ).not.toThrow();
  expect(() => validateEnvironment({ env: { "BAD-NAME": "value" } })).toThrow("env");
  expect(() => validateEnvironment({ cwd: "bad;path" })).toThrow("cwd");
  expect(() => validateEnvironment({ envFallback: "invalid" })).toThrow("envFallback");
});
