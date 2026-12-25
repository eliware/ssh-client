import { expect, test } from "@jest/globals";
import prepareConnection from "../../../../src/connection/lifecycle/client/options.mjs";

test("prepares transport settings with verified connection security", async () => {
  const hostVerifier = () => true;
  const prepared = await prepareConnection({
    host: "localhost",
    port: 2222,
    username: "ssh-user",
    password: "pw",
    hostVerifier,
    ClientClass: class {},
  });

  expect(prepared.clientConfig).toMatchObject({
    host: "localhost",
    port: 2222,
    username: "ssh-user",
    password: "pw",
    hostVerifier: expect.any(Function),
  });
});

test("rejects when connection options are missing", async () => {
  await expect(prepareConnection()).rejects.toMatchObject({ code: "SSH_INVALID_OPTIONS" });
});
