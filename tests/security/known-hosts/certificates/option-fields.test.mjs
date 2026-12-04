import { expect, test } from "@jest/globals";
import readCertificateOptionFields from "../../../../src/security/known-hosts/certificates/option-fields.mjs";

const string = (value) => {
  const bytes = Buffer.from(value);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(bytes.length);
  return Buffer.concat([length, bytes]);
};

test("parses unique certificate option fields", () => {
  expect(() =>
    readCertificateOptionFields(Buffer.concat([string("a"), string("1")])),
  ).not.toThrow();
});

test("rejects empty and duplicate certificate option names", () => {
  expect(() => readCertificateOptionFields(Buffer.concat([string(""), string("")]))).toThrow(
    "invalid host certificate options",
  );
  const repeated = Buffer.concat([string("a"), string("1"), string("a"), string("2")]);
  expect(() => readCertificateOptionFields(repeated)).toThrow("invalid host certificate options");
});

test("rejects malformed option fields", () => {
  expect(() => readCertificateOptionFields(Buffer.from([0, 0, 0]))).toThrow("truncated");
});
