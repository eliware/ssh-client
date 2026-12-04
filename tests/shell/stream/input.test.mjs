import { expect, jest, test } from "@jest/globals";
import attachStreamInput from "../../../src/shell/stream/input.mjs";
test("invokes input setup", () => {
  const stream = {};
  const input = jest.fn();
  attachStreamInput(stream, input);
  expect(input).toHaveBeenCalledWith(stream);
});
test("maps input failures", () => {
  const stream = { close: jest.fn() };
  expect(() =>
    attachStreamInput(stream, () => {
      throw Error("bad input");
    }),
  ).toThrow(/SSH shell input error/);
  expect(stream.close).toHaveBeenCalled();
});

test("preserves the input failure phase", () => {
  const stream = { close: jest.fn() };
  try {
    attachStreamInput(stream, () => {
      throw Error("input");
    });
  } catch (error) {
    expect(error).toMatchObject({ code: "SSH_SHELL", context: { phase: "input" } });
  }
});

test("handles an input failure when the stream has no close method", () => {
  expect(() =>
    attachStreamInput({}, () => {
      throw "input failure";
    }),
  ).toThrow("SSH shell input error: input failure");
});
