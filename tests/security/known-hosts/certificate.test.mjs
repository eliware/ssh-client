import { expect, test } from "@jest/globals";
import parseCertificate from "../../../src/security/known-hosts/certificate.mjs";

function field(value) {
  const bytes = Buffer.from(value);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(bytes.length);
  return Buffer.concat([length, bytes]);
}

test("ignores a plain host key", () => {
  expect(parseCertificate(field("ssh-ed25519"))).toBeNull();
});
