import { expect, test } from "@jest/globals";
import renderDirectory from "../../../../src/exec/commands/environment/directory.mjs";

test.each([
  ["posix", "/tmp", "cd '/tmp'"],
  ["powershell", "C:\\temp", "Set-Location 'C:\\temp'"],
  ["cmd", "C:\\Program Files", 'cd /d "C:\\Program Files"'],
])("renders a %s directory change", (envFallback, cwd, expected) => {
  expect(renderDirectory(cwd, envFallback)).toBe(expected);
});

test("omits directory changes when no working directory exists", () => {
  expect(renderDirectory(undefined, "posix")).toBe("");
});
