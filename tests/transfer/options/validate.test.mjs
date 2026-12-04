import { expect, test } from "@jest/globals";
import validateTransferOptions from "../../../src/transfer/options/validate.mjs";

test("validates shared transfer fields", () => {
  expect(() =>
    validateTransferOptions({ localPath: "a", remotePath: "b" }, "upload", [
      "localPath",
      "remotePath",
    ]),
  ).not.toThrow();
  expect(() => validateTransferOptions(null, "upload", ["localPath", "remotePath"])).toThrow(
    "options",
  );
  expect(() => validateTransferOptions("invalid", "upload", ["localPath", "remotePath"])).toThrow(
    "options",
  );
  expect(() => validateTransferOptions([], "upload", ["localPath", "remotePath"])).toThrow(
    "options",
  );
  expect(() =>
    validateTransferOptions({ localPath: "", remotePath: "b" }, "upload", [
      "localPath",
      "remotePath",
    ]),
  ).toThrow("options");
});
