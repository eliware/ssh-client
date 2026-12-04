import { promises as fs } from "node:fs";
import { homedir } from "node:os";
import finishVerification from "./callback.mjs";
import validateVerifierOptions from "./validate-options.mjs";
import evaluateHostTrust from "./evaluate-host-trust.mjs";

export default function createHostVerifier(options = {}) {
  const { host, port = 22, utils, fsLib = fs, homedirFn = homedir } = options;
  if (!validateVerifierOptions(options)) return () => false;
  const hosts = port === 22 ? [host] : [`[${host}]:${port}`];
  return (key, callback) =>
    finishVerification(
      evaluateHostTrust(key, { ...options, fsLib, homedirFn, hosts, utils }),
      callback,
    );
}
