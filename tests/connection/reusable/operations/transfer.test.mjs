import { expect, jest, test } from "@jest/globals";
import createTransferHandlers from "../../../../src/connection/reusable/operations/transfer.mjs";

test("registers queued upload and download operations", () => {
  const admit = jest.fn(() => "queued");
  const handlers = createTransferHandlers({ client: {}, admit });
  expect(handlers.upload({ localPath: "local" })).toBe("queued");
  expect(admit).toHaveBeenLastCalledWith("upload", expect.any(Function), true, {}, undefined);
  expect(handlers.download({ remotePath: "remote" })).toBe("queued");
  expect(admit).toHaveBeenLastCalledWith("download", expect.any(Function), true, {}, undefined);
});
