import { expect, test } from "@jest/globals";
import validateSignatureFields from "../../../../src/security/known-hosts/certificates/validate-signature-fields.mjs";

const string = (value) => {
  const bytes = Buffer.from(value);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(bytes.length);
  return Buffer.concat([length, bytes]);
};

test("accepts complete certificate signature fields", () => {
  const value = Buffer.concat([string("ssh-ed25519"), string("signature")]);
  expect(() =>
    validateSignatureFields(
      Buffer.concat([Buffer.alloc(4), value]),
      { next: 4 + value.length, value },
      { value: Buffer.from("ca") },
    ),
  ).not.toThrow();
});

test("rejects trailing data and an empty signing key", () => {
  const value = Buffer.concat([string("ssh-ed25519"), string("signature")]);
  expect(() =>
    validateSignatureFields(
      Buffer.concat([Buffer.alloc(4), value, Buffer.from([0])]),
      { next: 4 + value.length, value },
      { value: Buffer.from("ca") },
    ),
  ).toThrow("invalid host certificate signature fields");
  expect(() =>
    validateSignatureFields(
      Buffer.concat([Buffer.alloc(4), value]),
      { next: 4 + value.length, value },
      { value: Buffer.alloc(0) },
    ),
  ).toThrow("invalid host certificate signature fields");
});
