import { expect, test } from "@jest/globals";
import prepareShellOptions from "../../src/shell/options.mjs";

test("omits terminal settings when the caller does not provide them", () => {
  expect(prepareShellOptions({ timeout: 0 })).toBeUndefined();
});

test("returns validated terminal settings", () => {
  expect(prepareShellOptions({ timeout: 10, term: "xterm", cols: 80, rows: 24 })).toEqual({
    term: "xterm",
    cols: 80,
    rows: 24,
  });
});
