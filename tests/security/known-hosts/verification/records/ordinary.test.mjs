import { expect, test } from "@jest/globals";
import validateOrdinaryRecord from "../../../../../src/security/known-hosts/verification/records/ordinary.mjs";

test("validates an ordinary host key", () => {
  const utils = { parseKey: () => ({ getPublicSSH: () => "ssh-ed25519 key" }) };
  expect(validateOrdinaryRecord(["router", "ssh-ed25519", "key"], utils)).toEqual({
    invalid: false,
    keyRecord: "ssh-ed25519 key",
  });
});
