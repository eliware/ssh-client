import { expect, test } from "@jest/globals";
import validateCmdEnvironment from "../../../src/environment/render/cmd-validation.mjs";

test("rejects cmd expansion in environment values", () => {
  expect(() => validateCmdEnvironment([["A", "%PATH%"]])).toThrow("expansion");
  expect(() => validateCmdEnvironment([["A", "!PATH!"]])).toThrow("expansion");
  expect(() => validateCmdEnvironment([["A", "plain"]])).not.toThrow();
});
