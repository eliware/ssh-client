import { expect, test } from "@jest/globals";
import validateTransferTimeout from "../../../src/transfer/options/timeout.mjs";

test("accepts a missing or non-negative transfer timeout", () => {
  expect(() => validateTransferTimeout({}, "upload")).not.toThrow();
  expect(() => validateTransferTimeout({ timeout: 10 }, "download")).not.toThrow();
});

test.each([-1, Infinity, NaN])("rejects an invalid transfer timeout: %s", (timeout) => {
  expect(() => validateTransferTimeout({ timeout }, "upload")).toThrow("timeout");
});
