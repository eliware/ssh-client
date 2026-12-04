import { expect, test } from "@jest/globals";
import createPipelineError from "../../../../src/exec/runner/pipeline/errors.mjs";

test("maps channel, command, and stderr failures with context", () => {
  expect(createPipelineError("channel", { message: "unavailable" })).toMatchObject({
    code: "SSH_EXEC",
    context: { operation: "exec", phase: "channel" },
  });
  expect(createPipelineError("command", { message: "failed" })).toMatchObject({ code: "SSH_EXEC" });
  expect(createPipelineError("stderr", { message: "failed" })).toMatchObject({
    code: "SSH_EXEC",
    context: { operation: "exec", phase: "stderr" },
  });
  expect(createPipelineError("channel", {})).toMatchObject({ code: "SSH_EXEC" });
});
