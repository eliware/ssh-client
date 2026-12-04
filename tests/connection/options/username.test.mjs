import { afterEach, expect, test } from "@jest/globals";
import selectConnectionUsername from "../../../src/connection/options/username.mjs";

const originalUser = process.env.USER;
const originalUsername = process.env.USERNAME;

afterEach(() => {
  if (originalUser === undefined) delete process.env.USER;
  else process.env.USER = originalUser;
  if (originalUsername === undefined) delete process.env.USERNAME;
  else process.env.USERNAME = originalUsername;
});

test("keeps an explicit username", () => {
  process.env.USER = "local-user";
  expect(selectConnectionUsername("ssh-user")).toBe("ssh-user");
});

test("uses USER when no username is configured", () => {
  process.env.USER = "local-user";
  expect(selectConnectionUsername(undefined)).toBe("local-user");
});

test("uses USERNAME when USER is empty", () => {
  process.env.USER = "";
  process.env.USERNAME = "windows-user";
  expect(selectConnectionUsername(undefined)).toBe("windows-user");
});

test("returns undefined when no username source is available", () => {
  delete process.env.USER;
  delete process.env.USERNAME;
  expect(selectConnectionUsername(undefined)).toBeUndefined();
});
