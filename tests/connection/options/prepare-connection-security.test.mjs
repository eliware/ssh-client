import { expect, test } from "@jest/globals";
import prepareConnectionSecurity from "../../../src/connection/options/prepare-connection-security.mjs";

test("requires host verification for the default client class", async () => {
  class DefaultClient {}
  await expect(
    prepareConnectionSecurity({ host: "router", privateKey: "KEY" }, DefaultClient),
  ).rejects.toThrow("host verification");
});
