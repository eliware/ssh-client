import { expect, test } from "@jest/globals";
import renderCmdEnvironment from "../../../src/environment/render/cmd.mjs";

test("renders cmd environment assignments", () => {
  expect(renderCmdEnvironment("run", [["A", "value"]])).toBe('set "A=value" && run');
});
