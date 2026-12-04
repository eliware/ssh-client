import { expect, test } from "@jest/globals";
import execOperationMetadata from "../../src/logging/exec-operation-metadata.mjs";

test("builds execution metadata with a command count", () => {
  expect(execOperationMetadata({ host: "router", commands: ["one", "two"] })).toEqual({
    operation: "exec",
    host: "router",
    port: 22,
    commandCount: 2,
  });
  expect(execOperationMetadata({ commands: "one" })).toEqual({ operation: "exec", port: 22 });
  expect(execOperationMetadata()).toEqual({ operation: "exec", port: 22 });
});
