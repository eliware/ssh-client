import { expect, test } from "@jest/globals";
import parseCertificate from "../../../../src/security/known-hosts/certificates/parse.mjs";
import parseAndRebuildCertificate from "../../../../src/security/known-hosts/certificate.mjs";

const string = (value) => {
  const bytes = Buffer.isBuffer(value) ? value : Buffer.from(value);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(bytes.length);
  return Buffer.concat([length, bytes]);
};

function certificate(
  type,
  publicFields,
  {
    principals = ["router"],
    signingKey = "ca",
    signature = Buffer.concat([string("ssh-ed25519"), string("signature")]),
    critical = Buffer.alloc(0),
    extensions = Buffer.alloc(0),
    reserved = "",
  } = {},
) {
  const principalList = Buffer.concat(principals.map(string));
  const uint64 = (value) => {
    const bytes = Buffer.alloc(8);
    bytes.writeBigUInt64BE(BigInt(value));
    return bytes;
  };
  const uint32 = Buffer.alloc(4);
  uint32.writeUInt32BE(2);
  return Buffer.concat([
    string(type),
    string("nonce"),
    ...publicFields.map(string),
    uint64(7),
    uint32,
    string("key-id"),
    string(principalList),
    uint64(100),
    uint64(200),
    string(critical),
    string(extensions),
    string(reserved),
    string(signingKey),
    string(signature),
  ]);
}

test("ignores non-certificate host keys", () => {
  const field = (value) => Buffer.concat([Buffer.from([0, 0, 0, value.length]), value]);
  expect(parseCertificate(field(Buffer.from("ssh-ed25519")))).toBeNull();
});

test("rejects truncated certificate fields", () => {
  expect(() => parseCertificate(Buffer.alloc(2))).toThrow("truncated");
  const field = (value) => Buffer.concat([Buffer.from([0, 0, 0, value.length]), value]);
  expect(() => parseCertificate(field(Buffer.from("ssh-ed25519-cert-v01@openssh.com")))).toThrow(
    "truncated",
  );
});

test.each([
  ["ssh-ed25519", ["key"]],
  ["ssh-rsa", ["exponent", "modulus"]],
  ["ecdsa-sha2-nistp256", ["nistp256", "point"]],
])("parses %s host certificates", (base, fields) => {
  const type = `${base}-cert-v01@openssh.com`;
  const parsed = parseCertificate(certificate(type, fields));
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
  expect(parsed.signed.length).toBeLessThan(certificate(type, fields).length);
});

test("parses an empty principal list and rejects unsupported certificate data", () => {
  const type = "ssh-ed25519-cert-v01@openssh.com";
  expect(parseCertificate(certificate(type, ["key"], { principals: [] })).principals).toEqual([]);
  expect(() => parseCertificate(certificate("unsupported-cert-v01@openssh.com", []))).toThrow(
    "unsupported host certificate type",
  );
});

test("rejects certificate options during complete certificate parsing", () => {
  const type = "ssh-ed25519-cert-v01@openssh.com";
  const option = Buffer.concat([string("force-command"), string(string("command"))]);
  expect(() =>
    parseAndRebuildCertificate(certificate(type, ["key"], { critical: option })),
  ).toThrow("unsupported host certificate options");
  expect(() =>
    parseAndRebuildCertificate(certificate(type, ["key"], { extensions: Buffer.from([0, 0, 0]) })),
  ).toThrow("truncated");
});

test("rejects unsupported extensions and nonempty reserved fields", () => {
  const type = "ssh-ed25519-cert-v01@openssh.com";
  const extensions = Buffer.concat([string("permit-pty"), string("")]);
  expect(() => parseAndRebuildCertificate(certificate(type, ["key"], { extensions }))).toThrow(
    "unsupported host certificate extensions",
  );
  expect(() => parseCertificate(certificate(type, ["key"], { reserved: "reserved" }))).toThrow(
    "unsupported host certificate reserved field",
  );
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
    parseCertificate(certificate("ssh-ed25519-cert-v01@openssh.com", ["key"], { signature })),
  ).toThrow(/invalid host certificate signature fields|truncated SSH string/);
});
