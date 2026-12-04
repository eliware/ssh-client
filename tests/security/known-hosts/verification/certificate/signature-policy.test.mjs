import { expect, test } from "@jest/globals";
import selectCertificateSignaturePolicy from "../../../../../src/security/known-hosts/verification/certificate/signature-policy.mjs";

test.each([
  ["ssh-ed25519", { keyType: "ssh-ed25519" }],
  ["rsa-sha2-256", { keyType: "ssh-rsa", hash: "sha256" }],
  ["rsa-sha2-512", { keyType: "ssh-rsa", hash: "sha512" }],
  ["ecdsa-sha2-nistp256", { keyType: "ecdsa-sha2-nistp256", hash: "sha256" }],
  ["ecdsa-sha2-nistp384", { keyType: "ecdsa-sha2-nistp384", hash: "sha384" }],
  ["ecdsa-sha2-nistp521", { keyType: "ecdsa-sha2-nistp521", hash: "sha512" }],
])("selects the key type and hash for %s", (name, policy) => {
  expect(selectCertificateSignaturePolicy(name)).toEqual(policy);
});

test("rejects unknown signature algorithms", () => {
  expect(selectCertificateSignaturePolicy("unknown-algorithm")).toBeUndefined();
});
