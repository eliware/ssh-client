import { expect, test } from "@jest/globals";
import validateMarkedRecord from "../../../../../src/security/known-hosts/verification/records/marked.mjs";

test("validates a marked host key", () => {
  const utils = { parseKey: () => ({ getPublicSSH: () => "ssh-ed25519 key" }) };
  expect(
    validateMarkedRecord(["@revoked", "router", "ssh-ed25519", "key"], "@revoked", utils),
  ).toEqual({
    invalid: false,
    keyRecord: "ssh-ed25519 key",
  });
});
