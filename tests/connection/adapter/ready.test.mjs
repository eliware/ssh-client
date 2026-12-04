import { expect, test } from "@jest/globals";
import createClientReadyAdapter from "../../../src/connection/adapter/ready.mjs";

test("provides a connect method", () => {
  const adapter = createClientReadyAdapter({});

  adapter.connect();

  expect(adapter.connect).toEqual(expect.any(Function));
});
