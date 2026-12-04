import { expect, jest, test } from "@jest/globals";
import closeConnection from "../../../../src/connection/lifecycle/client/close.mjs";

test("closeConnection closes its client and updates state", async () => {
  const events = new Map();
  const states = [];
  const client = {
    once: (event, callback) => events.set(event, callback),
    removeListener: () => {},
    end: () => events.get("close")(),
  };
  await expect(closeConnection(client, (state) => states.push(state))).resolves.toBeUndefined();
  expect(states).toEqual(["closing", "closed"]);
});

test("closes after the client end method throws", async () => {
  const client = {
    once() {},
    removeListener() {},
    end() {
      throw Error("end failed");
    },
    destroy: jest.fn(),
  };
  const states = [];

  await expect(closeConnection(client, (state) => states.push(state))).resolves.toBeUndefined();

  expect(client.destroy).toHaveBeenCalledTimes(1);
  expect(states).toEqual(["closing", "closed"]);
});
