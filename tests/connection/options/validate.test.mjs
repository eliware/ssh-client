import { expect, test } from "@jest/globals";
import validateConnectionOptions from "../../../src/connection/options/validate.mjs";
import prepareConnection from "../../../src/connection/lifecycle/client/options.mjs";

test("requires a connection host through option validation and setup", async () => {
  expect(() => validateConnectionOptions({}, 100)).toThrow("host");
  await expect(prepareConnection()).rejects.toMatchObject({ code: "SSH_INVALID_OPTIONS" });
});
