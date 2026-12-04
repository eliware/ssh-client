import { expect, test } from "@jest/globals";
import validateConnectionLimits from "../../../src/connection/options/limits.mjs";

test("accepts a valid port and connection timeout", () => {
  expect(() => validateConnectionLimits({ port: 22, connectTimeout: 100 })).not.toThrow();
});

test.each([0, 65536, 1.5])("rejects an invalid port %s", (port) => {
  expect(() => validateConnectionLimits({ port, connectTimeout: 100 }, ["port"])).toThrow(
    "TCP endpoint number",
  );
});

test.each([0, Number.NaN, Infinity, -1, "fast"])(
  "rejects an invalid connection timeout %s",
  (connectTimeout) => {
    expect(() =>
      validateConnectionLimits({ port: 22, connectTimeout }, ["connectTimeout"]),
    ).toThrow("connectTimeout");
  },
);
