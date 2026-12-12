import { afterEach, beforeEach, expect, jest, test } from "@jest/globals";
import { EventEmitter } from "node:events";

const openShell = jest.fn();
const reusableExec = jest.fn();
const reusableUpload = jest.fn();
const reusableDownload = jest.fn();
const closeOnTransportFailure = jest.fn();

jest.unstable_mockModule("../../../../src/shell.mjs", () => ({ default: openShell }));
jest.unstable_mockModule("../../../../src/operations/reusable.mjs", () => ({
  default: reusableExec,
}));
jest.unstable_mockModule("../../../../src/transfer/upload.mjs", () => ({
  default: reusableUpload,
}));
jest.unstable_mockModule("../../../../src/transfer/download.mjs", () => ({
  default: reusableDownload,
}));
jest.unstable_mockModule("../../../../src/connection/reusable/failure-state.mjs", () => ({
  default: closeOnTransportFailure,
}));

const { default: createReusableClientApi } =
  await import("../../../../src/connection/lifecycle/client/api.mjs");

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  closeOnTransportFailure.mockImplementation((state, error) => {
    if (["SSH_TIMEOUT", "SSH_SHELL", "SSH_COMMAND_TIMEOUT"].includes(error.code))
      state.set("closed");
    return error;
  });
  openShell.mockResolvedValue("shell");
  reusableExec.mockResolvedValue("exec");
  reusableUpload.mockResolvedValue("upload");
  reusableDownload.mockResolvedValue("download");
});

afterEach(() => jest.useRealTimers());

function createApiClient(onEnd = () => {}) {
  const listeners = new Map();
  return {
    once(event, callback) {
      const callbacks = listeners.get(event) ?? [];
      callbacks.push(callback);
      listeners.set(event, callbacks);
      return this;
    },
    end() {
      onEnd();
      for (const callback of listeners.get("close") ?? []) callback();
    },
  };
}

test("rejects API operations after close", async () => {
  const api = createReusableClientApi(createApiClient(), { host: "router" });
  await api.close();
  await expect(api.exec([])).rejects.toMatchObject({ code: "SSH_CONNECTION" });
  await expect(api.shell()).rejects.toMatchObject({ code: "SSH_CONNECTION" });
  await expect(api.upload({ localPath: "a" })).rejects.toMatchObject({
    code: "SSH_CONNECTION",
  });
  await expect(api.download({ remotePath: "a" })).rejects.toMatchObject({
    code: "SSH_CONNECTION",
  });
});

test("waits for active queued work before ending the connection", async () => {
  let finishExecution;
  reusableExec.mockImplementationOnce(() => new Promise((resolve) => (finishExecution = resolve)));
  const end = jest.fn();
  const api = createReusableClientApi(createApiClient(end), { host: "router" });
  const execution = api.exec(["run"]);
  await Promise.resolve();
  await Promise.resolve();
  expect(reusableExec).toHaveBeenCalledTimes(1);
  const closing = api.close();
  await Promise.resolve();
  expect(api.state).toBe("closing");
  expect(end).not.toHaveBeenCalled();
  finishExecution("done");
  await expect(execution).resolves.toBe("done");
  await closing;
  expect(end).toHaveBeenCalledTimes(1);
});

test("forces close when active queued work does not settle", async () => {
  let finishExecution;
  reusableExec.mockImplementationOnce(() => new Promise((resolve) => (finishExecution = resolve)));
  const end = jest.fn();
  const api = createReusableClientApi(createApiClient(end), { host: "router" });
  const execution = api.exec(["run"]);
  await Promise.resolve();
  await Promise.resolve();
  const closing = api.close();
  await jest.advanceTimersByTimeAsync(1000);
  await closing;
  expect(api.state).toBe("closed");
  expect(end).not.toHaveBeenCalled();
  finishExecution("done");
  await expect(execution).resolves.toBe("done");
});

test("closes API state after shell and command timeouts", async () => {
  const shellTimeout = Object.assign(Error("shell timeout"), { code: "SSH_TIMEOUT" });
  openShell.mockRejectedValueOnce(shellTimeout);
  const shellApi = createReusableClientApi(createApiClient(), { host: "router" });
  await expect(shellApi.shell()).rejects.toBe(shellTimeout);
  expect(shellApi.state).toBe("closed");

  const commandTimeout = Object.assign(Error("command timeout"), {
    code: "SSH_COMMAND_TIMEOUT",
  });
  reusableExec.mockRejectedValueOnce(commandTimeout);
  const execApi = createReusableClientApi(createApiClient(), { host: "router" });
  await expect(execApi.exec(["run"])).rejects.toBe(commandTimeout);
  expect(execApi.state).toBe("closed");
});

test("closes API state after an open shell stream fails", async () => {
  let rejectCompletion;
  const completion = new Promise((_, reject) => {
    rejectCompletion = reject;
  });
  openShell.mockResolvedValueOnce({ completion });
  const api = createReusableClientApi(createApiClient(), { host: "router" });
  const session = await api.shell();
  const failure = Object.assign(Error("shell stream failed"), { code: "SSH_SHELL" });
  const rejected = expect(session.completion).rejects.toBe(failure);
  rejectCompletion(failure);
  await rejected;
  await jest.runAllTimersAsync();
  expect(api.state).toBe("closed");
});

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
  };
  const api = createReusableClientApi(client, { host: "router", privateKey: "KEY" });
  reusableUpload.mockImplementationOnce(() => new Promise((_, reject) => (release = reject)));
  const first = api.upload({ localPath: "a", remotePath: "b" });
  const second = api.upload({ localPath: "c", remotePath: "d" });
  const queuedExec = api.exec(["echo queued"]);
  const queuedDownload = api.download({ remotePath: "c", localPath: "d" });
  const closing = api.close();
  release?.(new Error("late"));
  await expect(first).rejects.toBeDefined();
  await expect(second).rejects.toMatchObject({ code: "SSH_CONNECTION" });
  await expect(queuedExec).rejects.toMatchObject({ code: "SSH_CONNECTION" });
  await expect(queuedDownload).rejects.toMatchObject({ code: "SSH_CONNECTION" });
  client.close?.();
  await closing.catch(() => {});
});
