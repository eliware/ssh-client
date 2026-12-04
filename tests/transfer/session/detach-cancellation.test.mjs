import { expect, jest, test } from "@jest/globals";
import detachTransferCancellation from "../../../src/transfer/session/detach-cancellation.mjs";

test("removes the cancellation listener", () => {
  const removeEventListener = jest.fn();
  detachTransferCancellation({ removeEventListener }, jest.fn());
  expect(removeEventListener).toHaveBeenCalledWith("abort", expect.any(Function));
});
