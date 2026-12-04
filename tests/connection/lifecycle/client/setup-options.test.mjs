import { expect, test } from "@jest/globals";
import prepareConnectionSetup from "../../../../src/connection/lifecycle/client/setup-options.mjs";

test("normalizes connection defaults before validation", () => {
  expect(prepareConnectionSetup({ host: "router", ClientClass: class {} })).toMatchObject({
    host: "router",
    port: 22,
    connectTimeout: 10000,
  });
});
