import { expect, jest, test } from "@jest/globals";
import prepareConnection from "../../../../src/connection/lifecycle/client/options.mjs";

test("uses fallback username and default port", async () => {
  const originalUser = process.env.USER;
  process.env.USER = "fallback-user";
  const mockFs = { readFile: jest.fn().mockResolvedValue("PRIVATEKEY") };
  try {
    const prepared = await prepareConnection({
      host: "localhost",
      password: "pw",
      hostVerifier: () => true,
      ClientClass: class {},
      fsLib: mockFs,
    });
    expect(prepared.clientConfig.username).toBe("fallback-user");
    expect(prepared.clientConfig.port).toBe(22);
  } finally {
    if (originalUser === undefined) delete process.env.USER;
    else process.env.USER = originalUser;
  }
});
