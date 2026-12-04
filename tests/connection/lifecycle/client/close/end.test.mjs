import { expect, jest, test } from "@jest/globals";
import endClient from "../../../../../src/connection/lifecycle/client/close/end.mjs";

test("ends the client and settles after an end failure", () => {
  const finish = jest.fn();
  const destroy = jest.fn();
  endClient(
    {
      end: () => {
        throw Error("end failed");
      },
      destroy,
    },
    finish,
  );
  expect(destroy).toHaveBeenCalledTimes(1);
  expect(finish).toHaveBeenCalledTimes(1);
});
