import { expect, jest, test } from "@jest/globals";
import attachCloseEvents from "../../../../../src/connection/lifecycle/client/close/listeners.mjs";

test("attaches and detaches close event handlers", () => {
  const handlers = {};
  const client = {
    once: jest.fn((event, handler) => {
      handlers[event] = handler;
    }),
    removeListener: jest.fn(),
    destroy: jest.fn(),
  };
  const finish = jest.fn();
  const detach = attachCloseEvents(client, finish);
  expect(Object.keys(handlers)).toEqual(["close", "end", "error"]);
  detach();
  expect(client.removeListener).toHaveBeenCalledTimes(3);
});

test("detaches listeners when client listener setup fails", () => {
  const failure = Error("listener setup failed");
  const client = {
    once: jest.fn((event) => {
      if (event === "end") throw failure;
    }),
    removeListener: jest.fn(),
  };
  expect(() => attachCloseEvents(client, jest.fn())).toThrow(failure);
  expect(client.removeListener).toHaveBeenCalledTimes(3);
});
