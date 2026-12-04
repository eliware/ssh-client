import { expect, jest, test } from "@jest/globals";
const openShell = jest.fn();
jest.unstable_mockModule("../../../../src/shell.mjs", () => ({ default: openShell }));
const { default: createShellHandler } =
  await import("../../../../src/connection/reusable/operations/shell.mjs");

test("queues a shell setup operation", () => {
  const admit = jest.fn(() => "opened");
  const handler = createShellHandler({ client: {}, options: {}, state: {}, admit });
  expect(handler()).toBe("opened");
  expect(admit).toHaveBeenCalledWith("shell", expect.any(Function), true, {}, expect.any(Function));
});

test("closes the connection when shell setup fails", async () => {
  const failure = Object.assign(Error("shell failed"), { code: "SSH_SHELL" });
  openShell.mockRejectedValueOnce(failure);
  const state = {
    open: true,
    isOpen() {
      return this.open;
    },
    set(value) {
      this.open = value === "open";
    },
  };
  const close = jest.fn(() => Promise.reject(Error("close failed")));
  const handler = createShellHandler({
    client: {},
    options: {},
    state,
    close,
    admit: (_operation, action) => action(),
  });
  await expect(handler()).rejects.toBe(failure);
  await Promise.resolve();
  expect(state.open).toBe(false);
  expect(close).toHaveBeenCalledTimes(1);
});
