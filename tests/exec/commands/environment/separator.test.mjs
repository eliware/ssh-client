import { expect, test } from "@jest/globals";
import selectCommandSeparator from "../../../../src/exec/commands/environment/separator.mjs";

test.each([
  ["powershell", "; "],
  ["posix", " && "],
  ["cmd", " && "],
])("selects a separator for %s", (envFallback, expected) => {
  expect(selectCommandSeparator(envFallback)).toBe(expected);
});
