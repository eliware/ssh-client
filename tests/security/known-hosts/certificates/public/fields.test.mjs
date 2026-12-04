import { expect, test } from "@jest/globals";
import parsePublicFields from "../../../../../src/security/known-hosts/certificates/public/fields.mjs";

const string = (value) => {
  const bytes = Buffer.from(value);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(bytes.length);
  return Buffer.concat([length, bytes]);
};

test.each([
  ["ssh-ed25519", ["key"]],
  ["ssh-rsa", ["exponent", "modulus"]],
  ["ecdsa-sha2-nistp256", ["curve", "point"]],
])("parses public fields for %s certificates", (base, values) => {
  const key = Buffer.concat(values.map(string));
  const parsed = parsePublicFields(base, key, 0, `${base}-cert-v01@openssh.com`);
  expect(parsed.publicFields).toEqual(values.map((value) => Buffer.from(value)));
  expect(parsed.offset).toBe(key.length);
});

test("rejects unsupported public key types", () => {
  expect(() => parsePublicFields("unsupported", Buffer.alloc(0), 0, "unsupported-cert")).toThrow(
    "unsupported host certificate type",
  );
});
