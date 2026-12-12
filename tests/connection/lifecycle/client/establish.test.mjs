import { expect, jest, test } from "@jest/globals";
import establishClient from "../../../../src/connection/lifecycle/client/establish.mjs";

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
