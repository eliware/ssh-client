import { expect, jest, test } from "@jest/globals";
import createCloseController from "../../../../../src/connection/lifecycle/client/close/controller.mjs";

test("shares a close promise and retries after a failed close", async () => {
  const listeners = new Map();
  let attempts = 0;
  const client = {
    once: (event, callback) => listeners.set(event, callback),
    removeListener: jest.fn(),
    end: jest.fn(() => {
      attempts += 1;
      if (attempts === 1) listeners.get("error")(Error("shutdown"));
      else {
        listeners.get("close")();
        listeners.get("error")(Error("late shutdown error"));
      }
    }),
  };
  const state = { set: jest.fn() };
  const close = createCloseController(client, state);
  const first = close();

  expect(close()).toBe(first);
  await expect(first).rejects.toMatchObject({ code: "SSH_CONNECTION" });
  await expect(close()).resolves.toBeUndefined();
  expect(client.end).toHaveBeenCalledTimes(2);
});
