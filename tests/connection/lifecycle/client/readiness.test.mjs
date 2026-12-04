import { expect, jest, test } from "@jest/globals";
import createReadinessHandlers from "../../../../src/connection/lifecycle/client/readiness.mjs";

test("reports transport errors only before readiness", () => {
  const finish = jest.fn();
  let ready = false;
  const handlers = createReadinessHandlers(finish, () => ready);
  handlers.error(Error("connect failed"));
  expect(finish).toHaveBeenCalledWith(expect.objectContaining({ code: "SSH_CONNECTION" }));
  finish.mockClear();
  ready = true;
  handlers.error(Error("late error"));
  handlers.end();
  handlers.close();
  expect(finish).not.toHaveBeenCalled();
});
