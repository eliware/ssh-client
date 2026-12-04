import { expect, test } from "@jest/globals";
import defaultConnectionPort from "../../../src/connection/options/defaults.mjs";

test("provides the default connection port", () => {
  expect(defaultConnectionPort()).toBe(22);
  expect(defaultConnectionPort(2222)).toBe(2222);
});
