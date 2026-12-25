import { expect, jest, test } from "@jest/globals";
import createStreamCompletion from "../../../src/shell/stream/completion.mjs";

test("supports streams without event listeners", async () => {
  await expect(createStreamCompletion({}, jest.fn())).resolves.toEqual({ code: null });
});

test("coordinates stream errors and ignores a later close event", async () => {
  const handlers = {};
  const stream = {
    once: (event, callback) => {
      handlers[event] = callback;
    },
    end: jest.fn(),
  };
  const closeStream = jest.fn();
  const completion = createStreamCompletion(stream, closeStream);
  handlers.error(Error("broken"));
  handlers.close(0);

  await expect(completion).rejects.toMatchObject({ code: "SSH_SHELL" });
  expect(stream.end).toHaveBeenCalledTimes(1);
  expect(closeStream).toHaveBeenCalledTimes(1);
});
