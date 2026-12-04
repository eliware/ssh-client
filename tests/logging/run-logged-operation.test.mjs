import { expect, test } from "@jest/globals";
import runLoggedOperation from "../../src/logging/run-logged-operation.mjs";

test("returns the operation result", async () => {
  await expect(
    runLoggedOperation(undefined, { operation: "exec" }, async () => "done"),
  ).resolves.toBe("done");
});
