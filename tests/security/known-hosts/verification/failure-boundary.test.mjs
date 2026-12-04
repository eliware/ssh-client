import { expect, test } from "@jest/globals";
import rejectUntrustedOnFailure from "../../../../src/security/known-hosts/verification/failure-boundary.mjs";

test("returns the host trust decision", async () => {
  await expect(rejectUntrustedOnFailure(async () => true)).resolves.toBe(true);
  await expect(rejectUntrustedOnFailure(async () => false)).resolves.toBe(false);
});

test("rejects trust when evaluation fails", async () => {
  await expect(
    rejectUntrustedOnFailure(async () => {
      throw Error("invalid trust data");
    }),
  ).resolves.toBe(false);
});
