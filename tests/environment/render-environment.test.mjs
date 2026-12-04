import { expect, test } from "@jest/globals";
import renderEnvironment from "../../src/environment/render-environment.mjs";

test("renders supported environments", () => {
  expect(renderEnvironment("run", { A: "x'y" }, "posix")).toContain("export A='x'\\''y'; run");
  expect(renderEnvironment("run", { A: "x'y" }, "powershell")).toContain("$env:A='x''y'; run");
  expect(renderEnvironment("run", { A: "value" }, "cmd")).toContain('set "A=value" && run');
  expect(renderEnvironment("run", undefined, undefined)).toBe("run");
  expect(renderEnvironment("run", {}, "cmd")).toBe("run");
  expect(renderEnvironment("run", { A: "x" }, "unknown")).toBe("run");
});
