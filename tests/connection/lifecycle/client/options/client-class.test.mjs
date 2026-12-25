import { expect, test } from "@jest/globals";
import prepareConnectionSecurity from "../../../../../src/connection/options/prepare-connection-security.mjs";
import selectClientClass from "../../../../../src/connection/lifecycle/client/options/client-class.mjs";

test("selects the configured client or the default client", () => {
  class DefaultClient {}
  class CustomClient {}
  expect(selectClientClass({}, DefaultClient)).toBe(DefaultClient);
  expect(selectClientClass({ ClientClass: CustomClient }, DefaultClient)).toBe(CustomClient);
});

test("prepares security for a custom client class", async () => {
  class DefaultClient {}
  class CustomClient {}
  const security = await prepareConnectionSecurity(
    {
      host: "router",
      privateKey: "KEY",
      hostVerifier: () => true,
      ClientClass: CustomClient,
    },
    DefaultClient,
  );
  expect(security.key).toBe("KEY");
  expect(security.verifier).toEqual(expect.any(Function));
});
