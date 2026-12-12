import { expect, test } from "@jest/globals";
import createClientConfig from "../../../../../src/connection/lifecycle/client/options/config.mjs";

test("maps connection settings and security into transport configuration", () => {
  expect(
    createClientConfig({
      settings: {
        host: "router",
        port: 22,
        username: "user",
        passphrase: "phrase",
        password: "password",
        agent: "agent",
        knownHosts: "known hosts",
      },
      security: { key: "key", verifier: "verifier" },
      connectTimeout: 500,
    }),
  ).toEqual({
    host: "router",
    port: 22,
    username: "user",
    privateKey: "key",
    passphrase: "phrase",
    password: "password",
    agent: "agent",
    hostVerifier: "verifier",
    knownHosts: "known hosts",
    readyTimeout: 500,
    authTimeout: 500,
  });
});
