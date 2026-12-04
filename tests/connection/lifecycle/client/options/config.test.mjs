import { expect, test } from "@jest/globals";
import createClientConfig from "../../../../../src/connection/lifecycle/client/options/config.mjs";
import connect from "../../../../../src/connection/lifecycle/client/connect.mjs";

test("maps the loaded key to SSH2 privateKey for reusable connections", async () => {
  let transportOptions;
  class KeyClient {
    once(event, handler) {
      this.handlers ??= {};
      this.handlers[event] = handler;
      if (event === "ready") queueMicrotask(handler);
      return this;
    }
    on() {
      return this;
    }
    connect(options) {
      transportOptions = options;
    }
    end() {
      this.handlers.close?.();
    }
  }
  await connect({
    host: "router",
    privateKeyPath: "/key",
    knownHosts: "router ssh-ed25519 AAAA",
    fsLib: { readFile: async () => "PRIVATE KEY" },
    ClientClass: KeyClient,
  });
  expect(transportOptions.privateKey).toBe("PRIVATE KEY");
  expect(transportOptions.key).toBeUndefined();
});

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
