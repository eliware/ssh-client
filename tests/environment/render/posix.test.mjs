import { expect, test } from "@jest/globals";
import renderPosixEnvironment from "../../../src/environment/render/posix.mjs";

test("renders POSIX environment assignments", () => {
  expect(renderPosixEnvironment("run", [["A", "x'y"]])).toBe("export A='x'\\''y'; run");
});
