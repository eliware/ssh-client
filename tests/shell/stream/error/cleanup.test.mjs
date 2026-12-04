import { expect, jest, test } from "@jest/globals";
import cleanupShellStreamOnError from "../../../../src/shell/stream/error/cleanup.mjs";

test("closes and ends the stream after an error", () => {
  const close = jest.fn();
  const end = jest.fn();
  cleanupShellStreamOnError({ end }, close);

  expect(close).toHaveBeenCalledTimes(1);
  expect(end).toHaveBeenCalledTimes(1);
});

test("contains a stream cleanup error", () => {
  const end = jest.fn();
  expect(() =>
    cleanupShellStreamOnError({ end }, () => {
      throw Error("close");
    }),
  ).not.toThrow();
  expect(end).not.toHaveBeenCalled();
});
