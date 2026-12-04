import { expect, jest, test } from "@jest/globals";
import safelyDestroy from "../../../../src/connection/lifecycle/client/destroy-fallback.mjs";

test("safely destroys transports even when destroy throws", () => {
  const client = {
    destroy: jest.fn(() => {
      throw Error("gone");
    }),
  };
  expect(() => safelyDestroy(client)).not.toThrow();
  expect(client.destroy).toHaveBeenCalled();
});
