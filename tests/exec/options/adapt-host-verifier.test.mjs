import { expect, jest, test } from "@jest/globals";
import adaptHostVerifier from "../../../src/exec/options/adapt-host-verifier.mjs";
import prepareHostVerification from "../../../src/connection/options/host-verification.mjs";

test("adapts a custom verifier through connection options", () => {
  const verifier = prepareHostVerification({ hostVerifier: (_key, done) => done(true) });
  const callback = jest.fn();
  expect(verifier(Buffer.from("key"), callback)).toBeUndefined();
  expect(callback).toHaveBeenCalledWith(true);
});

test("adapts synchronous, asynchronous, callback, and failure verifiers", async () => {
  const callback = jest.fn();
  adaptHostVerifier(() => true)("key", callback);
  expect(callback).toHaveBeenCalledWith(true);
  await new Promise((resolve) => {
    adaptHostVerifier(() => Promise.resolve(false))("key", (value) => {
      expect(value).toBe(false);
      resolve();
    });
  });
  await new Promise((resolve) => {
    adaptHostVerifier(() => Promise.reject(Error("bad")))("key", (value) => {
      expect(value).toBe(false);
      resolve();
    });
  });
  await new Promise((resolve) => {
    adaptHostVerifier((_key, done) => done(true))("key", (value) => {
      expect(value).toBe(true);
      resolve();
    });
  });
  await new Promise((resolve) => {
    adaptHostVerifier(() => {
      throw Error("bad");
    })("key", (value) => {
      expect(value).toBe(false);
      resolve();
    });
  });
});

test("ignores duplicate verifier completion", () => {
  const callback = jest.fn();
  adaptHostVerifier((_key, done) => {
    done(true);
    done(false);
  })("key", callback);
  expect(callback).toHaveBeenCalledTimes(1);
});
