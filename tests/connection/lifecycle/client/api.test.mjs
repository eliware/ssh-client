import { expect, jest, test } from "@jest/globals";
import { EventEmitter } from "node:events";
import createReusableClientApi from "../../../../src/connection/lifecycle/client/api.mjs";

test("reports an end failure after closing the API state", async () => {
  const client = {
    end: jest.fn(() => {
      throw Error("closed");
    }),
    once: jest.fn(),
  };
  const api = createReusableClientApi(client, { host: "router", privateKey: "KEY" });
  expect(api.state).toBe("open");
  await expect(api.close()).rejects.toMatchObject({
    code: "SSH_CONNECTION",
    cause: expect.objectContaining({ message: "closed" }),
  });
  expect(api.state).toBe("closed");
});

test("marks the reusable API closed when its transport closes", () => {
  const client = new EventEmitter();
  const api = createReusableClientApi(client, { host: "router", privateKey: "KEY" });
  expect(api.state).toBe("open");
  client.emit("close");
  expect(api.state).toBe("closed");
});

test("marks the reusable API closed when its transport emits an error", () => {
  const client = new EventEmitter();
  const api = createReusableClientApi(client, { host: "router", privateKey: "KEY" });
  client.emit("error", Error("transport failed"));
  expect(api.state).toBe("closed");
});

test("rejects queued work after close begins", async () => {
  let release;
  const client = {
    end: jest.fn(),
    once(event, callback) {
      if (event === "close") this.close = callback;
      return this;
    },
    sftp(callback) {
      release = callback;
    },
  };
  const api = createReusableClientApi(client, { host: "router", privateKey: "KEY" });
  const first = api.upload({ localPath: "a", remotePath: "b" });
  const second = api.upload({ localPath: "c", remotePath: "d" });
  const queuedExec = api.exec(["echo queued"]);
  const queuedDownload = api.download({ remotePath: "c", localPath: "d" });
  const closing = api.close();
  release?.(new Error("late"), undefined);
  await expect(first).rejects.toBeDefined();
  await expect(second).rejects.toMatchObject({ code: "SSH_CONNECTION" });
  await expect(queuedExec).rejects.toMatchObject({ code: "SSH_CONNECTION" });
  await expect(queuedDownload).rejects.toMatchObject({ code: "SSH_CONNECTION" });
  client.close?.();
  await closing.catch(() => {});
});
