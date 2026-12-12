import { expect, test } from "@jest/globals";
import transferSetupError from "../../../src/transfer/session/errors.mjs";

test("creates transfer setup errors", () => {
  expect(transferSetupError("upload", undefined, undefined)).toMatchObject({ code: "SSH_SFTP" });
  expect(transferSetupError("upload", "setup failed", undefined).message).toContain("setup failed");
  expect(transferSetupError("upload", Error("setup error"), {}).message).toContain("setup error");
});
