import { expect, test } from "@jest/globals";
import parseCertificate from "../../../src/security/known-hosts/certificate.mjs";

function field(value) {
  const bytes = Buffer.from(value);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(bytes.length);
  return Buffer.concat([length, bytes]);
}

function certificate() {
  const uint64 = (value) => {
    const bytes = Buffer.alloc(8);
    bytes.writeBigUInt64BE(BigInt(value));
    return bytes;
  };
  const uint32 = Buffer.alloc(4);
  uint32.writeUInt32BE(2);
  const signature = Buffer.concat([field("ssh-ed25519"), field("signature")]);
  return Buffer.concat([
    field("ssh-ed25519-cert-v01@openssh.com"),
    field("nonce"),
    field("key"),
    uint64(1),
    uint32,
    field("key-id"),
    field(field("router")),
    uint64(100),
    uint64(200),
    field(""),
    field(""),
    field(""),
    field("ca"),
    field(signature),
  ]);
}

test("rebuilds the certificate public key through the library entrypoint", () => {
  const result = parseCertificate(certificate());
  expect(result.hostKey).toEqual(Buffer.concat([field("ssh-ed25519"), field("key")]));
});

test("ignores a key outside the certificate format", () => {
  expect(parseCertificate(field("other-key-type"))).toBeNull();
});
