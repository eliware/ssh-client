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

test("rejects close errors and ignores later close events", async () => {
  const events = new Map();
  const client = {
    once: (event, callback) => events.set(event, callback),
    removeListener() {},
    end() {},
  };
  const closing = closeConnection(client, () => {});
  events.get("error")(Error("close failed"));
  events.get("close")();
  await expect(closing).rejects.toMatchObject({ code: "SSH_CONNECTION" });
});

test("closes after the client end method throws", async () => {
  const events = new Map();
  const client = {
    once(event, callback) {
      events.set(event, callback);
    },
    on(event, callback) {
      events.set(event, callback);
    },
    removeListener(event) {
      events.delete(event);
    },
    end() {
      throw Error("end failed");
    },
    destroy: jest.fn(),
  };
  const states = [];

  await expect(closeConnection(client, (state) => states.push(state))).resolves.toBeUndefined();

  expect(client.destroy).toHaveBeenCalledTimes(1);
  expect(states).toEqual(["closing", "closed"]);
  expect(() => events.get("error")(Error("late transport error"))).not.toThrow();
});
