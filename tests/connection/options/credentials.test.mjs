import { expect, test } from "@jest/globals";
import assembleAuthenticationCredentials from "../../../src/connection/options/credentials.mjs";

test("assembles the prepared key and authentication settings", () => {
  expect(
    assembleAuthenticationCredentials({
      key: "KEY",
      passphrase: "phrase",
      password: "secret",
      agent: "agent-socket",
    }),
  ).toEqual({
    key: "KEY",
    passphrase: "phrase",
    password: "secret",
    agent: "agent-socket",
  });
});
