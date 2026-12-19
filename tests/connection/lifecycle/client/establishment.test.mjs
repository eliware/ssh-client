import { expect, jest, test } from "@jest/globals";
import startClientEstablishment from "../../../../src/connection/lifecycle/client/establishment.mjs";

class EventClient {
  handlers = new Map();
  once(event, callback) {
    this.handlers.set(event, callback);
    return this;
  }
  on(event, callback) {
    this.handlers.set(event, callback);
    return this;
  }
  removeListener(event) {
    this.handlers.delete(event);
  }
}

test("rejects when connect throws after a synchronous ready event", async () => {
  class ReadyThenThrowClient extends EventClient {
    connect() {
      this.handlers.get("ready")();
      throw Error("connect failed");
    }
  }
  const client = new ReadyThenThrowClient();
  await expect(startClientEstablishment(client, {}, 100)).rejects.toMatchObject({
    code: "SSH_CONNECTION",
    message: "SSH connection error: connect failed",
  });
});

test("rejects when connect throws before a ready event", async () => {
  class ThrowingClient extends EventClient {
    connect() {
      throw Error("connect failed");
    }
  }
  await expect(startClientEstablishment(new ThrowingClient(), {}, 100)).rejects.toMatchObject({
    code: "SSH_CONNECTION",
    message: "SSH connection error: connect failed",
  });
});

test("stops the client when listener setup fails", async () => {
  const failure = Error("listener setup failed");
  class ListenerFailureClient extends EventClient {
    end = jest.fn();
    once(event, callback) {
      if (event === "end") throw failure;
      return super.once(event, callback);
    }
  }
  const client = new ListenerFailureClient();
  await expect(startClientEstablishment(client, {}, 100)).rejects.toMatchObject({
    code: "SSH_CONNECTION",
    cause: failure,
  });
  expect(client.end).toHaveBeenCalledTimes(1);
  expect(client.handlers.size).toBe(1);
  expect(client.handlers.has("error")).toBe(true);
  expect(() => client.handlers.get("error")(Error("late error"))).not.toThrow();
});

test("normalizes listener setup errors without a message", async () => {
  const client = {
    once() {
      throw Error("");
    },
    removeListener() {},
    end: jest.fn(),
  };
  await expect(startClientEstablishment(client, {}, 100)).rejects.toMatchObject({
    code: "SSH_CONNECTION",
    message: "SSH connection error: Error",
  });
  expect(client.end).toHaveBeenCalledTimes(1);
});

test("ignores synchronous end and close events after ready", async () => {
  class ReadyThenEndClient extends EventClient {
    connect() {
      this.handlers.get("ready")();
      this.handlers.get("end")();
      this.handlers.get("close")();
    }
  }
  const client = new ReadyThenEndClient();
  await expect(startClientEstablishment(client, {}, 100)).resolves.toBe(client);
});

test("connects when ready fires during listener setup", async () => {
  jest.useFakeTimers();
  try {
    class ReadyDuringSetupClient extends EventClient {
      end = jest.fn();
      connect = jest.fn();
      once(event, callback) {
        if (event === "ready") callback();
        else super.once(event, callback);
        return this;
      }
    }
    const client = new ReadyDuringSetupClient();
    await expect(startClientEstablishment(client, {}, 100)).resolves.toBe(client);
    jest.advanceTimersByTime(100);
    expect(client.connect).toHaveBeenCalledTimes(1);
    expect(client.end).not.toHaveBeenCalled();
    expect(client.handlers.size).toBe(0);
  } finally {
    jest.useRealTimers();
  }
});

test("rejects when a transport error fires during listener setup", async () => {
  class ErrorDuringSetupClient extends EventClient {
    connect = jest.fn();
    on(event, callback) {
      super.on(event, callback);
      if (event === "error") callback(Error("setup failed"));
      return this;
    }
    once(event, callback) {
      super.once(event, callback);
      if (event === "end") callback();
      return this;
    }
  }
  const client = new ErrorDuringSetupClient();
  await expect(startClientEstablishment(client, {}, 100)).rejects.toMatchObject({
    code: "SSH_CONNECTION",
  });
  expect(client.connect).not.toHaveBeenCalled();
});

test("starts the transport before queued readiness resolves", async () => {
  class QueuedReadyClient extends EventClient {
    connect = jest.fn();
    once(event, callback) {
      super.once(event, callback);
      if (event === "ready")
        queueMicrotask(() => {
          callback();
          this.handlers.get("error")?.(Error("late error"));
        });
      return this;
    }
  }
  const client = new QueuedReadyClient();
  await expect(startClientEstablishment(client, {}, 100)).resolves.toBe(client);
  expect(client.connect).toHaveBeenCalledTimes(1);
});

test.each(["error", "end", "close"])(
  "rejects when the transport emits %s before ready",
  async (event) => {
    class EarlyEventClient extends EventClient {
      connect() {
        this.handlers.get(event)(Error("early event"));
      }
    }
    await expect(startClientEstablishment(new EarlyEventClient(), {}, 100)).rejects.toMatchObject({
      code: "SSH_CONNECTION",
    });
  },
);

test("normalizes a primitive transport error", async () => {
  class PrimitiveErrorClient extends EventClient {
    connect() {
      this.handlers.get("error")("broken");
    }
  }
  await expect(startClientEstablishment(new PrimitiveErrorClient(), {}, 100)).rejects.toMatchObject(
    {
      code: "SSH_CONNECTION",
      message: "SSH connection error: broken",
    },
  );
});
