import { expect, test } from "@jest/globals";
import renderCmdEnvironment from "../../../src/environment/render/cmd.mjs";

test("renders cmd environment assignments", () => {
  expect(renderCmdEnvironment("run", [["A", 'x"y']])).toBe('set "A=x""y" && run');
});
