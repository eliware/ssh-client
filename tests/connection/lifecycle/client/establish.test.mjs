import { expect, jest, test } from "@jest/globals";
import establishClient from "../../../../src/connection/lifecycle/client/establish.mjs";
import connect from "../../../../src/connection/lifecycle/client/connect.mjs";

test("rejects when client construction throws", async () => {
  await expect(
    connect({
      host: "router",
      privateKey: "KEY",
      hostVerifier: () => true,
      ClientClass: class {
        constructor() {
          throw Error("construct");
        }
      },
    }),
  ).rejects.toMatchObject({ code: "SSH_CONNECTION" });
});

test("normalizes null thrown by the transport constructor", async () => {
  await expect(
    connect({
      host: "router",
      privateKey: "KEY",
      hostVerifier: () => true,
      ClientClass: class {
        constructor() {
          throw null;
        }
      },
    }),
  ).rejects.toMatchObject({ code: "SSH_CONNECTION", message: "SSH connection error: null" });
});

test("rejects transports missing required methods and stops the transport", async () => {
  const end = jest.fn();
  class InvalidClient {
    end() {
      end();
    }
  }
  await expect(establishClient(InvalidClient, {}, 100)).rejects.toMatchObject({
    code: "SSH_CONNECTION",
  });
  expect(end).toHaveBeenCalledTimes(1);
});
