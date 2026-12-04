import { expect, jest, test } from "@jest/globals";
import startClientTimeout from "../../../../src/connection/lifecycle/client/timeout.mjs";

test("finishes with a timeout error and stops the client", () => {
  jest.useFakeTimers();
  const client = { end: jest.fn() };
  const finish = jest.fn();
  startClientTimeout(client, 10, finish);
  jest.advanceTimersByTime(10);
  expect(finish).toHaveBeenCalledWith(expect.objectContaining({ code: "SSH_TIMEOUT" }));
  expect(client.end).toHaveBeenCalledTimes(1);
  jest.useRealTimers();
});
