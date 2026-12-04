import { expect, jest, test } from "@jest/globals";
import destroyFallback from "../../../src/connection/transport/destroy-fallback.mjs";

test("ignores transport destruction errors", () => {
  const destroy = jest.fn(() => {
    throw Error("destroy failed");
  });
  expect(() => destroyFallback({ destroy })).not.toThrow();
  expect(destroy).toHaveBeenCalledTimes(1);
});
