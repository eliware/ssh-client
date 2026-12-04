import { expect, jest, test } from "@jest/globals";
import attachStreamCompletion from "../../../src/shell/stream/attach-completion.mjs";

test("attaches completion and returns a bound close method", async () => {
  const close = jest.fn(function () {
    expect(this).toBe(stream);
  });
  const handlers = new Map();
  const stream = {
    close,
    once(event, callback) {
      handlers.set(event, callback);
    },
  };
  const closeStream = attachStreamCompletion(stream);
  expect(typeof stream.completion.then).toBe("function");
  closeStream();
  expect(close).toHaveBeenCalledTimes(1);
  handlers.get("close")(null);
  await expect(stream.completion).resolves.toEqual({ code: null });
});

test("attaches completion when the stream has no close method", async () => {
  let onClose;
  const stream = {
    once: (event, callback) => {
      if (event === "close") onClose = callback;
    },
  };
  expect(attachStreamCompletion(stream)).toBeUndefined();
  onClose(null);
  await expect(stream.completion).resolves.toEqual({ code: null });
});
