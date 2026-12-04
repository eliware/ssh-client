import { expect, jest, test } from "@jest/globals";
import detachConnectionLifecycle from "../../../src/connection/lifecycle/detach-events.mjs";

test("detaches lifecycle listeners", () => {
  const client = { removeListener: jest.fn() };
  const handlers = { onReady: jest.fn(), onError: jest.fn(), onEnd: jest.fn(), onClose: jest.fn() };

  detachConnectionLifecycle(client, handlers);

  expect(client.removeListener).toHaveBeenCalledTimes(4);
});

test("ignores listener cleanup errors", () => {
  const client = {
    removeListener: () => {
      throw Error("cleanup failed");
    },
  };
  expect(() => detachConnectionLifecycle(client, {})).not.toThrow();
});
