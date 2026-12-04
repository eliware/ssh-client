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

test("settles when an error fires during listener registration", async () => {
  const events = new Map();
  const client = {
    once(event, callback) {
      events.set(event, callback);
      if (event === "error") callback(Error("registration error"));
    },
    on(event, callback) {
      events.set(event, callback);
    },
    removeListener(event) {
      events.delete(event);
    },
    end: jest.fn(),
    destroy: jest.fn(),
  };
  await expect(closeConnection(client, () => {})).rejects.toMatchObject({
    cause: expect.objectContaining({ message: "registration error" }),
  });
  expect(client.destroy).toHaveBeenCalledTimes(1);
  expect(client.end).not.toHaveBeenCalled();
});

test("rejects close errors and ignores later close events", async () => {
  const events = new Map();
  const client = {
    once: (event, callback) => events.set(event, callback),
    removeListener: jest.fn((event) => {
      if (event === "close") throw Error("remove failed");
    }),
    end() {},
    destroy: jest.fn(),
  };
  const closing = closeConnection(client, () => {});
  events.get("error")(Error("close failed"));
  events.get("close")();
  await expect(closing).rejects.toMatchObject({ code: "SSH_CONNECTION" });
  expect(client.removeListener).toHaveBeenCalledTimes(3);
  expect(client.destroy).toHaveBeenCalledTimes(1);
});

test("destroys the client and closes state when listener setup fails", async () => {
  const failure = Error("listener setup failed");
  const client = {
    once(event) {
      if (event === "end") throw failure;
    },
    removeListener: jest.fn((event) => {
      if (event === "close") throw Error("remove failed");
    }),
    end: jest.fn(),
    destroy: jest.fn(),
  };
  const states = [];
  await expect(closeConnection(client, (state) => states.push(state))).rejects.toMatchObject({
    code: "SSH_CONNECTION",
    cause: failure,
  });
  expect(client.destroy).toHaveBeenCalledTimes(1);
  expect(client.end).not.toHaveBeenCalled();
  expect(client.removeListener).toHaveBeenCalledTimes(3);
  expect(states).toEqual(["closing", "closed"]);
});

test("destroys the client when operation draining fails", async () => {
  const failure = Error("operation drain failed");
  const client = {
    once() {},
    removeListener() {},
    end: jest.fn(),
    destroy: jest.fn(),
  };
  const states = [];
  await expect(
    closeConnection(
      client,
      (state) => states.push(state),
      () => Promise.reject(failure),
    ),
  ).rejects.toMatchObject({ cause: failure });
  expect(client.destroy).toHaveBeenCalledTimes(1);
  expect(client.end).not.toHaveBeenCalled();
  expect(states).toEqual(["closing", "closed"]);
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

  await expect(closeConnection(client, (state) => states.push(state))).rejects.toMatchObject({
    code: "SSH_CONNECTION",
    cause: expect.objectContaining({ message: "end failed" }),
  });

  expect(client.destroy).toHaveBeenCalledTimes(1);
  expect(states).toEqual(["closing", "closed"]);
  expect(() => events.get("error")(Error("late transport error"))).not.toThrow();
});
