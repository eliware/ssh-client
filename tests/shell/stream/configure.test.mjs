import { expect, jest, test } from "@jest/globals";
import configureShellStream from "../../../src/shell/stream/configure.mjs";

test("configures shell input and close handling", () => {
  const closeStream = jest.fn();
  const stream = { close: closeStream, end: jest.fn() };
  const onInput = jest.fn();

  configureShellStream(stream, { onInput, closeStream });
  stream.close();

  expect(onInput).toHaveBeenCalledWith(stream);
  expect(closeStream).toHaveBeenCalledTimes(1);
  expect(stream.end).toHaveBeenCalledTimes(1);
});

test("uses stream defaults when no input handler is supplied", () => {
  const close = jest.fn();
  const stream = { close, end: jest.fn() };

  configureShellStream(stream);
  stream.close();

  expect(close).toHaveBeenCalledTimes(1);
  expect(stream.end).toHaveBeenCalledTimes(1);
});
