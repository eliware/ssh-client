import { expect, test } from "@jest/globals";
import decideRecordTrust from "../../../../src/security/known-hosts/verification/record-trust.mjs";

test("rejects invalid and revoked records and accepts a trusted plain key", () => {
  const publicKey = { equals: () => true };
  const utils = { parseKey: () => ({ getPublicSSH: () => publicKey }) };
  const actual = { getPublicSSH: () => publicKey };
  expect(
    decideRecordTrust(
      { invalid: true, keys: [], revoked: [], authorities: [] },
      actual,
      null,
      utils,
    ).rejected,
  ).toBe(true);
  expect(
    decideRecordTrust(
      { invalid: false, keys: ["key"], revoked: ["key"], authorities: [] },
      actual,
      null,
      utils,
    ).rejected,
  ).toBe(true);
  expect(
    decideRecordTrust(
      { invalid: false, keys: ["key"], revoked: [], authorities: [] },
      actual,
      null,
      utils,
    ),
  ).toMatchObject({ accepted: true, rejected: false });
});
