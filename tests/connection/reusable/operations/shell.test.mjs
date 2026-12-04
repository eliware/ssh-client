import { expect, jest, test } from "@jest/globals";
import createShellHandler from "../../../../src/connection/reusable/operations/shell.mjs";

test("registers a shell operation without queueing it", () => {
  const admit = jest.fn(() => "opened");
  const handler = createShellHandler({ client: {}, options: {}, state: {}, admit });
  expect(handler()).toBe("opened");
  expect(admit).toHaveBeenCalledWith(
    "shell",
    expect.any(Function),
    false,
    {},
    expect.any(Function),
  );
});
