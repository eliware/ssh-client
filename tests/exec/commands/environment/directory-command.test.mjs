import { expect, test } from "@jest/globals";
import buildDirectoryCommand from "../../../../src/exec/commands/environment/directory-command.mjs";

test("composes directory changes with the selected shell separator", () => {
  expect(buildDirectoryCommand("run", "/tmp", "posix")).toBe("cd '/tmp' && run");
  expect(buildDirectoryCommand("run", "C:\\temp", "cmd")).toBe('cd /d "C:\\temp" && run');
});

test("leaves the command unchanged when no directory is set", () => {
  expect(buildDirectoryCommand("run", undefined, "posix")).toBe("run");
});
