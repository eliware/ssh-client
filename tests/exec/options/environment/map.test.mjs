import { expect, test } from "@jest/globals";
import validateEnvironmentMap from "../../../../src/exec/options/environment/map.mjs";

test("validates environment variable names and scalar values", () => {
  expect(() => validateEnvironmentMap({ FLAG: true })).not.toThrow();
  expect(() => validateEnvironmentMap({ "BAD-NAME": "value" })).toThrow("env");
  expect(() => validateEnvironmentMap({ "1A": "value" })).toThrow("env");
  expect(() => validateEnvironmentMap({ VALUE: {} })).toThrow("env");
});
