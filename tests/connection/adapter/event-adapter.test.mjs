import { expect, test } from "@jest/globals";
import createClientEventAdapter from "../../../src/connection/adapter/event-adapter.mjs";

test("supports transports without optional event methods", () => {
  const adapter = createClientEventAdapter({ on() {}, once() {} });
  expect(() => adapter.removeListener("ready", () => {})).not.toThrow();
  expect(() => adapter.emit("ready")).not.toThrow();
});
