import { expect, test } from "@jest/globals";
import validateTransferFields from "../../../../src/transfer/options/validate/fields.mjs";

const fields = ["localPath", "remotePath"];

test("accepts populated transfer paths", () => {
  expect(() =>
    validateTransferFields({ localPath: "local", remotePath: "remote" }, "upload", fields),
  ).not.toThrow();
});

test("rejects non-object transfer options", () => {
  for (const config of [null, "invalid", []])
    expect(() => validateTransferFields(config, "upload", fields)).toThrow("options");
});

test("rejects missing or empty transfer paths", () => {
  expect(() => validateTransferFields({ localPath: "local" }, "download", fields)).toThrow(
    "options",
  );
  expect(() =>
    validateTransferFields({ localPath: "", remotePath: "remote" }, "upload", fields),
  ).toThrow("options");
});
