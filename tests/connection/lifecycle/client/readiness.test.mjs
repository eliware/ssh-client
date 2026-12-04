import { expect, jest, test } from "@jest/globals";
import createReadinessHandlers from "../../../../src/connection/lifecycle/client/readiness.mjs";

test("settles successfully when readiness follows connect", () => {
  const finish = jest.fn();
  const handlers = createReadinessHandlers({ connect: () => handlers.ready() }, finish);
  handlers.connect({});
  expect(finish).toHaveBeenCalledTimes(1);
});

test("reports a connection error before readiness", () => {
  const finish = jest.fn();
  const handlers = createReadinessHandlers({ connect() {} }, finish);
  handlers.error(Error("connect failed"));
  expect(finish).toHaveBeenCalledWith(expect.objectContaining({ code: "SSH_CONNECTION" }));
});
