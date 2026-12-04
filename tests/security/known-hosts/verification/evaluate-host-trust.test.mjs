import { expect, test, jest } from "@jest/globals";
import evaluateHostTrust from "../../../../src/security/known-hosts/verification/evaluate-host-trust.mjs";

test("rejects a host when its trust file cannot be read", async () => {
  const fsLib = { readFile: jest.fn().mockRejectedValue(Error("missing")) };
  await expect(
    evaluateHostTrust("key", {
      knownHostsPath: "/hosts",
      fsLib,
      homedirFn: () => "/home",
      hosts: ["router"],
      utils: { parseKey() {} },
    }),
  ).resolves.toBe(false);
});
