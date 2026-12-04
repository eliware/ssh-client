import { expect, test } from "@jest/globals";
import validateShellSettings from "../../../../src/exec/options/environment/shell-settings.mjs";

test("validates a working directory and shell fallback", () => {
  expect(() => validateShellSettings("safe/path", "posix")).not.toThrow();
  expect(() => validateShellSettings("bad;path", "posix")).toThrow("cwd");
  expect(() => validateShellSettings("safe/path", "invalid")).toThrow("envFallback");
});
