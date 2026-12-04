import { expect, test } from "@jest/globals";
import prepareStreamCompletion from "../../../src/shell/stream/prepare-completion.mjs";

test("sets the stream completion promise", () => {
  const stream = { once() {} };
  prepareStreamCompletion(stream);
  expect(stream.completion).toBeInstanceOf(Promise);
});
