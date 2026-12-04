import { expect, jest, test } from "@jest/globals";
import assembleReusableClientApi from "../../../../../src/connection/lifecycle/client/api/assemble.mjs";

test("assembles the reusable API state, operations, and close method", () => {
  const state = { value: "open" };
  const operations = { exec: jest.fn(), shell: jest.fn() };
  const close = jest.fn();
  const api = assembleReusableClientApi(state, operations, close);
  expect(api.state).toBe("open");
  expect(api.exec).toBe(operations.exec);
  expect(api.shell).toBe(operations.shell);
  expect(api.close).toBe(close);
  state.value = "closed";
  expect(api.state).toBe("closed");
});
