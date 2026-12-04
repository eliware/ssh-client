import { afterEach, expect, test } from "@jest/globals";
import normalizeConnectionSettings from "../../../../src/connection/lifecycle/client/normalize-settings.mjs";

const originalUser = process.env.USER;
const originalUsername = process.env.USERNAME;

afterEach(() => {
  if (originalUser === undefined) delete process.env.USER;
  else process.env.USER = originalUser;
  if (originalUsername === undefined) delete process.env.USERNAME;
  else process.env.USERNAME = originalUsername;
});

test("normalizes connection settings and uses the process user", () => {
  process.env.USER = "local-user";
  process.env.USERNAME = "windows-user";
  expect(normalizeConnectionSettings({ host: "router" })).toEqual({
    host: "router",
    port: 22,
    username: "local-user",
    passphrase: undefined,
    password: undefined,
    agent: undefined,
    knownHosts: undefined,
    ClientClass: undefined,
  });
});

test("uses the Windows user when the process user is empty", () => {
  process.env.USER = "";
  process.env.USERNAME = "windows-user";
  expect(normalizeConnectionSettings({ host: "router", port: 2200 })).toMatchObject({
    port: 2200,
    username: "windows-user",
  });
});

test("keeps an explicit username", () => {
  process.env.USER = "local-user";
  expect(normalizeConnectionSettings({ host: "router", username: "ssh-user" })).toMatchObject({
    username: "ssh-user",
  });
});
