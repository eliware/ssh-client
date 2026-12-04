import { expect, jest, test } from "@jest/globals";
import attachEstablishmentListeners from "../../../src/connection/lifecycle/establishment-listeners.mjs";

test("attaches establishment listeners and detaches them once", () => {
  const client = {
    once: jest.fn(),
    on: jest.fn(),
    removeListener: jest.fn(),
  };
  const handlers = { onReady: jest.fn(), onError: jest.fn(), onEnd: jest.fn(), onClose: jest.fn() };
  const detach = attachEstablishmentListeners(client, handlers);
  expect(client.once).toHaveBeenCalledTimes(3);
  expect(client.on).toHaveBeenCalledWith("error", handlers.onError);
  detach();
  detach();
  expect(client.removeListener).toHaveBeenCalledTimes(4);
});

test("removes attached listeners when setup throws", () => {
  const client = {
    once(event) {
      if (event === "end") throw Error("listener setup failed");
    },
    on() {},
    removeListener: jest.fn((event) => {
      if (event === "ready") throw Error("listener removal failed");
    }),
  };
  const handlers = { onReady: jest.fn(), onError: jest.fn(), onEnd: jest.fn(), onClose: jest.fn() };
  expect(() => attachEstablishmentListeners(client, handlers)).toThrow("listener setup failed");
  expect(client.removeListener).toHaveBeenCalledTimes(4);
});
