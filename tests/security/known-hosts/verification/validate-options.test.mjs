import { expect, test } from "@jest/globals";
import validateVerifierOptions from "../../../../src/security/known-hosts/verification/validate-options.mjs";

test("requires a host, trust source, and key parser", () => {
  expect(validateVerifierOptions()).toBe(false);
  expect(
    validateVerifierOptions({ host: "router", knownHosts: "hosts", utils: { parseKey() {} } }),
  ).toBe(true);
});
