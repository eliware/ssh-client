import { expect, test } from "@jest/globals";
import renderCmdEnvironment from "../../../src/environment/render/cmd.mjs";

test("renders cmd environment assignments and rejects expansion", () => {
  expect(renderCmdEnvironment("run", [["A", 'x"y']])).toBe('set "A=x""y" && run');
  expect(() => renderCmdEnvironment("run", [["A", "%PATH%"]])).toThrow("expansion");
});
