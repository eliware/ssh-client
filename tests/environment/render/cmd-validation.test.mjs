import { expect, test } from "@jest/globals";
import validateCmdEnvironment from "../../../src/environment/render/cmd-validation.mjs";

test("rejects cmd expansion and command syntax in environment values", () => {
  expect(() => validateCmdEnvironment([["A", "%PATH%"]])).toThrow("command characters");
  expect(() => validateCmdEnvironment([["A", "!PATH!"]])).toThrow("command characters");
  expect(() => validateCmdEnvironment([["A", 'x" & whoami & "']])).toThrow("command characters");
  expect(() => validateCmdEnvironment([["A", "plain"]])).not.toThrow();
});
