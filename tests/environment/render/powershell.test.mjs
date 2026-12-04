import { expect, test } from "@jest/globals";
import renderPowerShellEnvironment from "../../../src/environment/render/powershell.mjs";

test("renders PowerShell environment assignments", () => {
  expect(renderPowerShellEnvironment("run", [["A", "x'y"]])).toBe("$env:A='x''y'; run");
});
