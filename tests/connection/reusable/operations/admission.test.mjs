import { expect, jest, test } from "@jest/globals";
import createOperationAdmission from "../../../../src/connection/reusable/operations/admission.mjs";

test("queues open operations and reports their metadata on success", async () => {
  const state = { isOpen: () => true, set: jest.fn() };
  const serialize = jest.fn((invoke) => invoke());
  const onSuccess = jest.fn();
  const admit = createOperationAdmission({
    options: { host: "router" },
    state,
    serialize,
  });
  await expect(
    admit("exec", async () => "done", true, { commandCount: 1 }, onSuccess),
  ).resolves.toBe("done");
  expect(serialize).toHaveBeenCalledTimes(1);
  expect(onSuccess).toHaveBeenCalledWith("done", {
    operation: "exec",
    host: "router",
    port: 22,
    commandCount: 1,
  });
});

test("rejects closed operations and marks connection failures", async () => {
  const closed = createOperationAdmission({
    options: {},
    state: { isOpen: () => false },
    serialize: (invoke) => invoke(),
  });
  await expect(closed("shell", jest.fn(), true)).rejects.toMatchObject({ code: "SSH_CONNECTION" });

  const state = { isOpen: () => true, set: jest.fn() };
  const admit = createOperationAdmission({ options: {}, state, serialize: (invoke) => invoke() });
  const failure = Object.assign(Error("transport failed"), { code: "SSH_CONNECTION" });
  await expect(admit("exec", () => Promise.reject(failure))).rejects.toBe(failure);
  expect(state.set).toHaveBeenCalledWith("closed");
});
