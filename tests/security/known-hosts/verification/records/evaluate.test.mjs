import { expect, test } from "@jest/globals";
import evaluateRecords from "../../../../../src/security/known-hosts/verification/records/evaluate.mjs";

const utils = { parseKey: (record) => ({ getPublicSSH: () => record }) };

test("collects matching ordinary key records", () => {
  expect(evaluateRecords("router ssh-ed25519 key", ["router"], utils)).toEqual({
    keys: ["ssh-ed25519 key"],
    authorities: [],
    revoked: [],
    invalid: false,
  });
});

test("collects revoked and certificate-authority records", () => {
  expect(
    evaluateRecords(
      "@revoked router ssh-ed25519 revoked\n@cert-authority router ssh-ed25519 ca",
      ["router"],
      utils,
    ),
  ).toEqual({
    keys: [],
    authorities: ["ssh-ed25519 ca"],
    revoked: ["ssh-ed25519 revoked"],
    invalid: false,
  });
});

test("skips comments and records for unrelated hosts", () => {
  expect(
    evaluateRecords(
      "\n# comment\nother.example malformed\n@revoked other.example malformed\nrouter ssh-ed25519 key",
      ["router"],
      utils,
    ),
  ).toMatchObject({ keys: ["ssh-ed25519 key"], authorities: [], revoked: [], invalid: false });
});

test("rejects malformed records for matching hosts", () => {
  expect(evaluateRecords("@unknown router key value", ["router"], utils)).toMatchObject({
    invalid: true,
  });
  expect(evaluateRecords("router ssh-ed25519", ["router"], utils)).toMatchObject({
    invalid: true,
  });
  expect(evaluateRecords("@revoked router ssh-ed25519", ["router"], utils)).toMatchObject({
    invalid: true,
  });
  expect(
    evaluateRecords("router ssh-ed25519 key", ["router"], { parseKey: () => null }),
  ).toMatchObject({ invalid: true });
  expect(
    evaluateRecords("router ssh-ed25519 key", ["router"], {
      parseKey: () => {
        throw Error("bad key");
      },
    }),
  ).toMatchObject({ invalid: true });
});
