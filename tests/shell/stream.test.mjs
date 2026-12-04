import { expect, jest, test } from "@jest/globals";
import openShell from "../../src/shell.mjs";
import attachShellStream from "../../src/shell/stream.mjs";

test("opens a shell, forwards data, and resolves stream completion", async () => {
  const handlers = {};
  const close = jest.fn();
  const data = jest.fn();
  let request;
  const stream = {
    on(event, callback) {
      handlers[event] = callback;
      return this;
    },
    once(event, callback) {
      handlers[event] = callback;
      return this;
    },
    close,
    end: jest.fn(),
  };
  const pending = openShell(
    { shell: (callback) => (request = callback), end: jest.fn() },
    { onData: data },
  );
  request(null, stream);
  const session = await pending;
  handlers.data(Buffer.from("output"));
  expect(data).toHaveBeenCalledWith(Buffer.from("output"));
  expect(session).toBe(stream);
  handlers.close(0);
  await expect(session.completion).resolves.toMatchObject({ code: 0 });
  stream.close();
  expect(close).toHaveBeenCalled();
  expect(stream.end).toHaveBeenCalled();
  const late = {
    close: jest.fn(),
  };
  request(null, late);
  expect(late.close).toHaveBeenCalledTimes(1);
});

test("attaches a stream with default event callbacks", () => {
  const listeners = new Map();
  const stream = {
    on(event, callback) {
      listeners.set(`on:${event}`, callback);
      return this;
    },
    once(event, callback) {
      listeners.set(`once:${event}`, callback);
      return this;
    },
  };
  expect(attachShellStream(stream)).toBe(stream);
  expect(() => listeners.get("on:data")("output")).not.toThrow();
  expect(() => listeners.get("on:error")(Error("ignored"))).not.toThrow();
});
