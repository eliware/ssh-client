import { expect, jest, test } from "@jest/globals";
import prepareSecurity from "../../../src/connection/options/security.mjs";
import prepareConnectionSecurity from "../../../src/connection/options/prepare-connection-security.mjs";

test("combines authentication and host verification options", async () => {
  const hostVerifier = jest.fn(() => true);
  const result = await prepareSecurity({
    host: "router",
    privateKey: "KEY",
    hostVerifier,
  });
  expect(result.key).toBe("KEY");
  expect(result.verifier).toBe(result.hostVerifier);
  const callback = jest.fn();
  result.verifier("KEY", callback);
  expect(callback).toHaveBeenCalledWith(true);
  expect(hostVerifier).toHaveBeenCalledWith("KEY", expect.any(Function));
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
