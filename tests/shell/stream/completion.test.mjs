import { expect, jest, test } from "@jest/globals";
import connect from "../../../src/connection/lifecycle/client/connect.mjs";
import createStreamCompletion from "../../../src/shell/stream/completion.mjs";
import prepareStreamCompletion from "../../../src/shell/stream/prepare-completion.mjs";
test("resolves close once", async () => {
  const handlers = {};
  const stream = {
    once: (event, fn) => {
      handlers[event] = fn;
    },
    end: jest.fn(),
  };
  const completion = createStreamCompletion(stream, jest.fn());
  handlers.close(0, "SIGTERM");
  handlers.end();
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
test("rejects errors and closes", async () => {
  const stream = {
    once: (event, fn) => {
      stream[event] = fn;
    },
    end: jest.fn(),
  };
  const close = jest.fn();
  const completion = createStreamCompletion(stream, close);
  stream.error(Error("broken"));
  await expect(completion).rejects.toMatchObject({ code: "SSH_SHELL" });
  expect(close).toHaveBeenCalled();
});
test("supports streams without once", async () => {
  await expect(createStreamCompletion({}, jest.fn())).resolves.toEqual({ code: null });
});

test("prepares the stream completion promise", async () => {
  const handlers = {};
  const stream = { once: (event, callback) => (handlers[event] = callback) };
  const wrapClose = prepareStreamCompletion(stream);
  expect(stream.completion).toBeInstanceOf(Promise);
  wrapClose();
  handlers.end();
  await expect(stream.completion).resolves.toEqual({ code: null });
});

test("handles string errors without cleanup and ignores later errors", async () => {
  const handlers = {};
  const stream = { once: (event, callback) => (handlers[event] = callback) };
  const completion = createStreamCompletion(stream);
  handlers.error("broken");
  handlers.error(Error("late"));
  await expect(completion).rejects.toMatchObject({ message: "SSH shell error: broken" });
});

test("completes a connected shell stream", async () => {
  class ShellClient {
    once(event, callback) {
      if (event === "ready") this.ready = callback;
      if (event === "close") this.close = callback;
      return this;
    }
    on() {
      return this;
    }
    connect() {
      this.ready();
    }
    end() {
      this.close?.();
    }
    shell(callback) {
      callback(null, {
        on() {
          return this;
        },
        once(event, handler) {
          if (event === "close") queueMicrotask(() => handler(0));
          return this;
        },
        close() {},
        end() {},
      });
    }
  }
  const client = await connect({ host: "router", privateKey: "KEY", ClientClass: ShellClient });
  const session = await client.shell();

  await expect(session.completion).resolves.toMatchObject({ code: 0 });
  session.close();
  await client.close();
});
