import { expect, jest, test } from "@jest/globals";
import createCloseEventHandlers from "../../../../../src/connection/lifecycle/client/close/event-handlers.mjs";

test("destroys the client after end and error events", () => {
  const client = { destroy: jest.fn() };
  const finish = jest.fn();
  const handlers = createCloseEventHandlers(client, finish);

  handlers.end();
  handlers.error("failure");

  expect(client.destroy).toHaveBeenCalledTimes(2);
  expect(finish).toHaveBeenNthCalledWith(1);
  expect(finish).toHaveBeenNthCalledWith(2, "failure");
});

test("settles a close event without destroying the client", () => {
  const client = { destroy: jest.fn() };
  const finish = jest.fn();
  const handlers = createCloseEventHandlers(client, finish);

  handlers.close();

  expect(client.destroy).not.toHaveBeenCalled();
  expect(finish).toHaveBeenCalledTimes(1);
});
