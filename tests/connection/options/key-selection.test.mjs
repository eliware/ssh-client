import { expect, jest, test } from "@jest/globals";
import selectAuthenticationKey from "../../../src/connection/options/key-selection.mjs";

test("loads a key when the options require one", async () => {
  const readFile = jest.fn().mockResolvedValue("KEY");
  await expect(
    selectAuthenticationKey({ privateKeyPath: "/key", password: "secret", fsLib: { readFile } }),
  ).resolves.toBe("KEY");
  expect(readFile).toHaveBeenCalledTimes(1);
});

test("skips key loading when password authentication has no key source", async () => {
  const readFile = jest.fn();
  await expect(
    selectAuthenticationKey({ password: "secret", fsLib: { readFile } }),
  ).resolves.toBeUndefined();
  expect(readFile).not.toHaveBeenCalled();
});
