import { expect, test } from "@jest/globals";
import validateExecutionMode from "../../../src/exec/options/mode.mjs";

test("rejects shell mode for command execution", () => {
  expect(() => validateExecutionMode(true)).toThrow("sshExec does not support shell");
  expect(() => validateExecutionMode(false)).not.toThrow();
});
