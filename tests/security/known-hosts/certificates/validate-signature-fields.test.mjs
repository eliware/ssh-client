import { expect, test } from "@jest/globals";
import validateSignatureFields from "../../../../src/security/known-hosts/certificates/validate-signature-fields.mjs";

test("accepts complete certificate signature fields", () => {
  expect(() =>
    validateSignatureFields(Buffer.alloc(4), { next: 4 }, { value: Buffer.from("ca") }),
  ).not.toThrow();
});

test("rejects trailing data and an empty signing key", () => {
  expect(() =>
    validateSignatureFields(Buffer.alloc(5), { next: 4 }, { value: Buffer.from("ca") }),
  ).toThrow("invalid host certificate signature fields");
  expect(() =>
    validateSignatureFields(Buffer.alloc(4), { next: 4 }, { value: Buffer.alloc(0) }),
  ).toThrow("invalid host certificate signature fields");
});
