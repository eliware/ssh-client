import { expect, test } from "@jest/globals";
import validateCommands from "../../../../src/exec/options/validation/commands.mjs";

test("validates the host and command list", () => {
  expect(() => validateCommands("host", ["run"])).not.toThrow();
  expect(() => validateCommands(undefined, ["run"])).toThrow("host and commands[]");
  expect(() => validateCommands("host", undefined)).toThrow("host and commands[]");
  expect(() => validateCommands("host", ["run", 1])).toThrow("commands[]");
});
