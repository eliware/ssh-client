import { expect, jest, test } from "@jest/globals";
import createExecHandler from "../../../../src/connection/reusable/operations/exec.mjs";

test("registers an execution operation with queue and logging details", () => {
  const admit = jest.fn(() => "queued");
  const handler = createExecHandler({ client: {}, options: {}, admit });
  expect(handler(["run"])).toBe("queued");
  expect(admit).toHaveBeenCalledWith(
    "exec",
    expect.any(Function),
    true,
    { commandCount: 1 },
    expect.any(Function),
  );
});
