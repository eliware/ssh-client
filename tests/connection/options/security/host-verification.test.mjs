import { expect, jest, test } from "@jest/globals";
import prepareHostVerification from "../../../../src/connection/options/security/host-verification.mjs";

test("uses the configured known-host source for the default verifier", async () => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date("2026-10-21T12:00:00.000Z"));
  const callback = jest.fn();
  try {
    const verifier = prepareHostVerification({
      host: "router",
      knownHosts: "router ssh-ed25519 AAAA",
    });
    verifier(Buffer.from("invalid key"), callback);
    await jest.runAllTimersAsync();
    expect(callback).toHaveBeenCalledWith(false);
  } finally {
    jest.useRealTimers();
  }
});
