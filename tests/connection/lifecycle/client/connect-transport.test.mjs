import { expect, jest, test } from "@jest/globals";
import createTransportConnector from "../../../../src/connection/lifecycle/client/connect-transport.mjs";

test("connects before resolving queued readiness", () => {
  const finish = jest.fn();
  const onError = jest.fn();
  const client = { connect: jest.fn() };
  const connector = createTransportConnector(client, finish, onError);
  const config = { host: "router" };
  connector.connect(config);
  expect(client.connect).toHaveBeenCalledWith(config);
  expect(finish).not.toHaveBeenCalled();
  connector.ready();
  expect(finish).toHaveBeenCalledTimes(1);
  expect(connector.isReady()).toBe(true);
});

test("settles when ready fires during connect or before connect", () => {
  const finishDuringConnect = jest.fn();
  let connecting;
  const client = { connect: () => connecting.ready() };
  connecting = createTransportConnector(client, finishDuringConnect, jest.fn());
  connecting.connect({});
  expect(finishDuringConnect).toHaveBeenCalledTimes(1);

  const readyFirstFinish = jest.fn();
  const readyFirst = createTransportConnector({ connect() {} }, readyFirstFinish, jest.fn());
  readyFirst.ready();
  expect(readyFirstFinish).not.toHaveBeenCalled();
  readyFirst.connect({});
  expect(readyFirstFinish).toHaveBeenCalledTimes(1);
});

test("routes connection throws according to readiness state", () => {
  const onError = jest.fn();
  const errorBeforeReady = createTransportConnector(
    {
      connect: () => {
        throw Error("failed");
      },
    },
    jest.fn(),
    onError,
  );
  errorBeforeReady.connect({});
  expect(onError).toHaveBeenCalledWith(expect.objectContaining({ message: "failed" }));

  const finish = jest.fn();
  let errorAfterReady;
  errorAfterReady = createTransportConnector(
    {
      connect: () => {
        errorAfterReady.ready();
        throw Error("late");
      },
    },
    finish,
    onError,
  );
  errorAfterReady.connect({});
  expect(finish).not.toHaveBeenCalled();
  expect(errorAfterReady.isReady()).toBe(false);
  expect(onError).toHaveBeenLastCalledWith(expect.objectContaining({ message: "late" }));
});
