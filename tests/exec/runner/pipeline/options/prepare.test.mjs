import { expect, test } from "@jest/globals";
import prepareExecutionOptions from "../../../../../src/exec/runner/pipeline/options/prepare.mjs";

test("validates execution options before preparing security", async () => {
  await expect(prepareExecutionOptions({}, class {}, {})).rejects.toMatchObject({
    code: "SSH_INVALID_OPTIONS",
  });
});
