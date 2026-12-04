import { expect, test } from "@jest/globals";
import validateTransferOptions from "../../../src/transfer/options/validate.mjs";

test("composes path, upload-mode, and timeout validation", () => {
  expect(() =>
    validateTransferOptions(
      { localPath: "local", remotePath: "remote", mode: 0o600, timeout: 10 },
      "upload",
      ["localPath", "remotePath"],
    ),
  ).not.toThrow();
  expect(() =>
    validateTransferOptions({ localPath: "local", remotePath: "remote", timeout: 0 }, "download", [
      "localPath",
      "remotePath",
    ]),
  ).not.toThrow();
});
