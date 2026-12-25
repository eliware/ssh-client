import { expect, test } from "@jest/globals";
import parseCertificateSignature from "../../../../../src/security/known-hosts/certificates/signature/parse.mjs";

const string = (value) => {
  const bytes = Buffer.from(value);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(bytes.length);
  return Buffer.concat([length, bytes]);
};

function parseSignature(value, signingKey = Buffer.from("ca"), trailing = Buffer.alloc(0)) {
  const signature = string(value);
  const offset = 4;
  const key = Buffer.concat([Buffer.alloc(offset), signature, trailing]);
  return parseCertificateSignature(key, offset, signingKey);
}

test("parses a complete signature field", () => {
  const value = Buffer.concat([string("ssh-ed25519"), string("signature")]);
  expect(parseSignature(value)).toEqual(value);
});

test.each([
  ["truncated signature fields", Buffer.from([0, 0, 0, 3, 0])],
  ["empty signature algorithm", Buffer.concat([string(""), string("signature")])],
  ["empty signature payload", Buffer.concat([string("ssh-ed25519"), string("")])],
])("rejects %s", (_name, value) => {
  expect(() => parseSignature(value)).toThrow(
    /invalid host certificate signature fields|truncated SSH string/,
  );
});

test("rejects trailing signature bytes and an empty signing key", () => {
  const value = Buffer.concat([string("ssh-ed25519"), string("signature")]);
  expect(() => parseSignature(value, Buffer.from("ca"), Buffer.from([0]))).toThrow(
    "invalid host certificate signature fields",
  );
  expect(() => parseSignature(value, Buffer.alloc(0))).toThrow(
    "invalid host certificate signature fields",
  );
});
