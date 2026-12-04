import { expect, test } from "@jest/globals";
import createClientOperationAdapter from "../../../src/connection/adapter/operation-adapter.mjs";

test("allows a transport without a destroy method", () => {
  const adapter = createClientOperationAdapter({ end() {}, exec() {}, sftp() {} });
  expect(() => adapter.destroy()).not.toThrow();
});
