import { expect, test } from "@jest/globals";
import resolveClientClass from "../../../../src/exec/runner/pipeline/transport.mjs";

test("uses the default SSH client when the class is null", () => {
  expect(resolveClientClass(null)).toBeDefined();
});
