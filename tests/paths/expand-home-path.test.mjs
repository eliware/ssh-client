import { expect, test } from "@jest/globals";
import { homedir } from "node:os";
import expandHomePath from "../../src/paths/expand-home-path.mjs";

test("expands home-relative paths", () => {
  expect(expandHomePath("~/.ssh/id_ed25519")).toBe(`${homedir()}/.ssh/id_ed25519`);
  expect(expandHomePath("~/.ssh/known_hosts", () => "/tmp/fixture/home")).toBe(
    "/tmp/fixture/home/.ssh/known_hosts",
  );
  expect(expandHomePath("/tmp/fixture/key", () => "/tmp/fixture/home")).toBe("/tmp/fixture/key");
  expect(expandHomePath()).toBeUndefined();
});
