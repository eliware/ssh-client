import { expect, test } from "@jest/globals";
import selectExecutionDefaults from "../../../../../src/exec/runner/pipeline/options/defaults.mjs";

test("selects execution defaults and timeout aliases", () => {
  class DefaultClient {}
  expect(selectExecutionDefaults({}, DefaultClient)).toMatchObject({
    port: 22,
    ClientClass: DefaultClient,
    connectTimeout: 10000,
    commandTimeout: 0,
    maxOutput: 1000000,
    pty: false,
    shell: false,
    keepAlive: false,
  });
  expect(
    selectExecutionDefaults({ timeout: 25, commandTimeout: 10, port: 2200 }, DefaultClient),
  ).toMatchObject({ port: 2200, commandTimeout: 25 });
});
