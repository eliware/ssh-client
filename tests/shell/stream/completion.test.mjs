import { expect, jest, test } from "@jest/globals";
import createStreamCompletion from "../../../src/shell/stream/completion.mjs";
test("uses the close exit code when end arrives first", async () => {
  const handlers = {};
  const stream = {
    once: (event, fn) => {
      handlers[event] = fn;
    },
    end: jest.fn(),
  };
  const completion = createStreamCompletion(stream, jest.fn());
  handlers.end();
  handlers.close(0, "SIGTERM");
  await expect(completion).resolves.toEqual({ code: 0, signal: "SIGTERM" });
});

test("uses a null exit code when the close event has no code", async () => {
  let close;
  const completion = createStreamCompletion({
    once: (event, callback) => {
      if (event === "close") close = callback;
    },
  });
  close(null);
  await expect(completion).resolves.toEqual({ code: null, signal: undefined });
});
test("rejects a stream error and ignores later events", async () => {
  const stream = {
    once: (event, fn) => {
      stream[event] = fn;
    },
    end: jest.fn(),
  };
  const close = jest.fn();
  const completion = createStreamCompletion(stream, close);
  stream.error(Error("broken"));
  stream.end();
  stream.close();
  stream.error(Error("late error"));
  await expect(completion).rejects.toMatchObject({ code: "SSH_SHELL" });
});
test("supports streams without once", async () => {
  await expect(createStreamCompletion({}, jest.fn())).resolves.toEqual({ code: null });
});
