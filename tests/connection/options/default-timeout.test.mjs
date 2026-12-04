import { expect, test } from "@jest/globals";
import defaultConnectionTimeout from "../../../src/connection/options/default-timeout.mjs";

test("provides the default connection timeout", () => {
  expect(defaultConnectionTimeout()).toBe(10000);
  expect(defaultConnectionTimeout(50)).toBe(50);
});
