import { expect, jest, test } from "@jest/globals";
import { EventEmitter } from "node:events";
import startCommandChannel from "../../../../../src/exec/runner/pipeline/command/start-channel.mjs";

test("stores the stream and registers command events", () => {
  const stream = new EventEmitter();
  stream.stderr = new EventEmitter();
  const channel = {};
  startCommandChannel({
    channel,
    stream,
    output: {},
    context: {},
    isCompleted: () => false,
    markCompleted: jest.fn(),
    next: jest.fn(),
  });
  expect(channel.value).toBe(stream);
  expect(stream.listenerCount("close")).toBe(1);
  expect(stream.stderr.listenerCount("data")).toBe(1);
});
