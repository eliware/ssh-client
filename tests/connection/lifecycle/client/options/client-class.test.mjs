import { expect, test } from "@jest/globals";
import selectClientClass from "../../../../../src/connection/lifecycle/client/options/client-class.mjs";

test("selects the configured client or the default client", () => {
  class DefaultClient {}
  class CustomClient {}
  expect(selectClientClass({}, DefaultClient)).toBe(DefaultClient);
  expect(selectClientClass({ ClientClass: CustomClient }, DefaultClient)).toBe(CustomClient);
});
