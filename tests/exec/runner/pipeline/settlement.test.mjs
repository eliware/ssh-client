import { expect, test } from "@jest/globals";
import claimSettlement from "../../../../src/exec/runner/pipeline/settlement.mjs";

test("claims an unsettled operation once", () => {
  const state = { settled: false };
  expect(claimSettlement(state)).toBe(true);
  expect(state.settled).toBe(true);
});

test("rejects a second settlement claim", () => {
  const state = { settled: true };
  expect(claimSettlement(state)).toBe(false);
});
