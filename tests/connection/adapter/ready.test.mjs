import { expect, jest, test } from "@jest/globals";
import createClientReadyAdapter from "../../../src/connection/adapter/ready.mjs";

test("emits readiness through the client adapter", () => {
  const emit = jest.fn();
  const adapter = createClientReadyAdapter({ emit });
  adapter.connect();
  expect(emit).toHaveBeenCalledWith("ready");
});
