import { expect, test, jest } from "@jest/globals";
import attachConnectionLifecycle from "../../../src/connection/lifecycle/events.mjs";
import detachConnectionLifecycle from "../../../src/connection/lifecycle/detach-events.mjs";

test("attaches and detaches lifecycle listeners", () => {
  const client = {
    once: jest.fn(() => client),
    on: jest.fn(() => client),
    removeListener: jest.fn(() => client),
  };
  const handlers = { onReady: jest.fn(), onError: jest.fn(), onEnd: jest.fn(), onClose: jest.fn() };
  expect(attachConnectionLifecycle(client, handlers)).toBe(client);
  detachConnectionLifecycle(client, handlers);
  expect(client.once).toHaveBeenCalledTimes(3);
  expect(client.on).toHaveBeenCalledWith("error", handlers.onError);
  expect(client.removeListener).toHaveBeenCalledTimes(4);
});

test("uses once when transport lacks on", () => {
  const client = { once: jest.fn(() => client) };
  attachConnectionLifecycle(client, { onReady() {}, onError() {}, onEnd() {}, onClose() {} });
  expect(client.once).toHaveBeenCalledTimes(4);
});

test("attaches persistent execution listeners and returns a detach function", () => {
  const calls = [];
  const client = {
    on(event, handler) {
      calls.push(["on", event, handler]);
      return this;
    },
    removeListener(event, handler) {
      calls.push(["remove", event, handler]);
    },
    once() {
      throw Error("persistent listener expected");
    },
  };
  const handlers = { onReady: jest.fn(), onError: jest.fn(), onEnd: jest.fn(), onClose: jest.fn() };
  const detach = attachConnectionLifecycle(client, handlers, { persistent: true });
  expect(calls.map(([kind, event]) => [kind, event])).toEqual([
    ["on", "ready"],
    ["on", "error"],
    ["on", "end"],
    ["on", "close"],
  ]);
  detach();
  expect(calls.slice(4).map(([kind]) => kind)).toEqual(["remove", "remove", "remove", "remove"]);
});
