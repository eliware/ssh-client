import { expect, jest, test } from "@jest/globals";
import createShellHandler from "../../../../src/connection/reusable/operations/shell.mjs";

test("queues a shell setup operation", () => {
  const admit = jest.fn(() => "opened");
  const handler = createShellHandler({ client: {}, options: {}, state: {}, admit });
  expect(handler()).toBe("opened");
  expect(admit).toHaveBeenCalledWith("shell", expect.any(Function), true, {}, expect.any(Function));
});
