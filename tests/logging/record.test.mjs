import { expect, test, jest } from "@jest/globals";
import logRecord from "../../src/logging/record.mjs";

test("writes a structured log record", () => {
  const info = jest.fn();
  const metadata = { operation: "connect" };
  logRecord({ info }, "info", "connection ready", metadata);
  expect(info).toHaveBeenCalledWith("connection ready", metadata);
});
