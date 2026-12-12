import { expect, test } from "@jest/globals";
import createHostCertificate, {
  sshString as string,
} from "../../../../test-fixtures/security/host-certificate.mjs";
import parseCertificate from "../../../../src/security/known-hosts/certificates/parse.mjs";

test("ignores non-certificate host keys", () => {
  expect(parseCertificate(string("ssh-ed25519"))).toBeNull();
});

test("rejects truncated certificate fields", () => {
  expect(() => parseCertificate(Buffer.alloc(2))).toThrow("truncated");
  expect(() => parseCertificate(string("ssh-ed25519-cert-v01@openssh.com"))).toThrow("truncated");
});

test.each([
  ["ssh-ed25519", ["key"]],
  ["ssh-rsa", ["exponent", "modulus"]],
  ["ecdsa-sha2-nistp256", ["nistp256", "point"]],
])("parses %s host certificates", (base, fields) => {
  const type = `${base}-cert-v01@openssh.com`;
  const parsed = parseCertificate(createHostCertificate(type, fields));
  expect(parsed).toMatchObject({
    typeText: type,
    base,
    kind: 2,
    after: 100n,
    before: 200n,
    principals: ["router"],
    signingKey: Buffer.from("ca"),
    signature: Buffer.concat([string("ssh-ed25519"), string("signature")]),
  });
  expect(parsed.signed.length).toBeLessThan(createHostCertificate(type, fields).length);
});

test("parses an empty principal list and rejects unsupported certificate data", () => {
  const type = "ssh-ed25519-cert-v01@openssh.com";
  expect(
    parseCertificate(createHostCertificate(type, ["key"], { principals: [] })).principals,
  ).toEqual([]);
  expect(() =>
    parseCertificate(createHostCertificate("unsupported-cert-v01@openssh.com", [])),
  ).toThrow("unsupported host certificate type");
});

test("rejects nonempty reserved fields", () => {
  const type = "ssh-ed25519-cert-v01@openssh.com";
  expect(() =>
    parseCertificate(createHostCertificate(type, ["key"], { reserved: "reserved" })),
  ).toThrow("unsupported host certificate reserved field");
});

test.each([
  ["truncated signature fields", Buffer.from([0, 0, 0, 3, 0])],
  ["empty signature algorithm", Buffer.concat([string(""), string("signature")])],
  ["empty signature payload", Buffer.concat([string("ssh-ed25519"), string("")])],
  [
    "trailing signature data",
    Buffer.concat([string("ssh-ed25519"), string("signature"), Buffer.from([0])]),
  ],
])("rejects %s", (_name, signature) => {
  expect(() =>
    parseCertificate(
      createHostCertificate("ssh-ed25519-cert-v01@openssh.com", ["key"], { signature }),
    ),
  ).toThrow(/invalid host certificate signature fields|truncated SSH string/);
});
