import { expect, jest, test } from "@jest/globals";
import attachConnectionEvents from "../../../src/exec/connection/events.mjs";

test("attaches ready, error, end, and close handlers", () => {
  const calls = [];
  const removals = [];
  const client = {
    on(event, handler) {
      calls.push([event, handler]);
      return this;
    },
    removeListener(event, handler) {
      removals.push([event, handler]);
      return this;
    },
  };
  const handlers = { onReady: jest.fn(), onError: jest.fn(), onClosed: jest.fn() };
  const detach = attachConnectionEvents(client, handlers);
  expect(detach).toEqual(expect.any(Function));
  expect(calls.map(([event]) => event)).toEqual(["ready", "error", "end", "close"]);
  expect(calls[0][1]).toBe(handlers.onReady);
  expect(calls[1][1]).toBe(handlers.onError);
  expect(calls[2][1]).toBe(handlers.onClosed);
  expect(calls[3][1]).toBe(handlers.onClosed);
  detach();
  expect(removals).toEqual(calls);
});
