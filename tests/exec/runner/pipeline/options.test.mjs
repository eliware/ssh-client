import { expect, test } from "@jest/globals";
import prepareExecution from "../../../../src/exec/runner/pipeline/options.mjs";

test("rejects aborted execution during option preparation", async () => {
  const controller = new AbortController();
  controller.abort();
  await expect(
    prepareExecution({
      host: "router",
      commands: [],
      privateKey: "KEY",
      hostVerifier: () => true,
      signal: controller.signal,
      ClientClass: class {},
    }),
  ).rejects.toMatchObject({ code: "SSH_CANCELLED" });
});

test("wraps connection security setup failures as invalid options", async () => {
  await expect(
    prepareExecution({
      host: "router",
      commands: [],
      privateKey: "KEY",
      hostVerifier: "invalid",
      ClientClass: class {},
    }),
  ).rejects.toMatchObject({ code: "SSH_INVALID_OPTIONS" });
});
