import { expect, test } from "@jest/globals";
import createPublicOperations from "../../src/public-api/operations.mjs";

test("creates wrappers for the public connection and transfer operations", async () => {
  const operations = createPublicOperations();

  await expect(operations.sshExec()).rejects.toMatchObject({ code: "SSH_INVALID_OPTIONS" });
  await expect(operations.connect()).rejects.toMatchObject({ code: "SSH_INVALID_OPTIONS" });
  await expect(operations.upload()).rejects.toMatchObject({ code: "SSH_INVALID_OPTIONS" });
  await expect(operations.download()).rejects.toMatchObject({ code: "SSH_INVALID_OPTIONS" });
});
