import { expect, jest, test } from "@jest/globals";
import prepareHostVerifier from "../../../../src/connection/options/security/verifier.mjs";

test("adapts a custom verifier to the callback interface", () => {
  const callback = jest.fn();
  const custom = jest.fn(() => true);
  const verifier = prepareHostVerifier({ hostVerifier: custom });
  verifier(Buffer.from("key"), callback);
  expect(custom).toHaveBeenCalledWith(Buffer.from("key"), expect.any(Function));
  expect(callback).toHaveBeenCalledWith(true);
});
