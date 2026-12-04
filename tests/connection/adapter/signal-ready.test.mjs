import { expect, test } from "@jest/globals";
import signalReady from "../../../src/connection/adapter/signal-ready.mjs";

test("allows clients without an event method", () => {
  expect(() => signalReady({})).not.toThrow();
});
