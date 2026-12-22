import { afterEach, expect, test } from "@jest/globals";
import selectConnectionUsername from "../../../src/connection/options/username.mjs";

const originalUser = process.env.USER;

afterEach(() => {
  if (originalUser === undefined) delete process.env.USER;
  else process.env.USER = originalUser;
});

test("keeps an explicit username", () => {
  process.env.USER = "local-user";
  expect(selectConnectionUsername("ssh-user")).toBe("ssh-user");
});

test("uses USER when no username is configured", () => {
  process.env.USER = "local-user";
  expect(selectConnectionUsername(undefined)).toBe("local-user");
});

test("returns undefined when no username source is available", () => {
  delete process.env.USER;
  expect(selectConnectionUsername(undefined)).toBeUndefined();
});

test("rejects an empty explicit username", () => {
  process.env.USER = "local-user";
  expect(() => selectConnectionUsername("")).toThrow(
    expect.objectContaining({ code: "SSH_INVALID_OPTIONS" }),
  );
});
