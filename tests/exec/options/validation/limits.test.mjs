import { expect, test } from "@jest/globals";
import validateExecutionLimits from "../../../../src/exec/options/validation/limits.mjs";

const valid = { port: 22, maxOutput: 10, connectTimeout: 1, commandTimeout: 0 };

test("accepts valid execution limits", () => {
  expect(() => validateExecutionLimits(valid)).not.toThrow();
});

test.each([
  [{ port: 0 }, "TCP endpoint number"],
  [{ port: 65536 }, "TCP endpoint number"],
  [{ port: 22.5 }, "TCP endpoint number"],
  [{ maxOutput: Infinity }, "maxOutput"],
  [{ connectTimeout: NaN }, "connectTimeout"],
  [{ commandTimeout: -1 }, "commandTimeout"],
])("rejects an invalid execution limit", (override, message) => {
  expect(() => validateExecutionLimits({ ...valid, ...override })).toThrow(message);
});
