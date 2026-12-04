import { expect, test } from "@jest/globals";
import normalizeConnectionSettings from "../../../../../src/connection/lifecycle/client/options/settings.mjs";

test("normalizes connection settings", () => {
  expect(normalizeConnectionSettings({ host: "router", username: "ssh-user" })).toEqual({
    host: "router",
    port: 22,
    username: "ssh-user",
    passphrase: undefined,
    password: undefined,
    agent: undefined,
    knownHosts: undefined,
    ClientClass: undefined,
  });
});
