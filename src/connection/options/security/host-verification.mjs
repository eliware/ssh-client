import validateHostVerificationPolicy from "../verification-policy.mjs";
import prepareHostVerifier from "./verifier.mjs";

function prepareHostVerification(options) {
  validateHostVerificationPolicy({
    hostVerifier: options.hostVerifier,
    knownHosts: options.knownHosts,
    knownHostsPath: options.knownHostsPath,
    hostCaPath: options.hostCaPath,
    requireVerification: options.requireVerification,
    clientIsDefault: options.clientIsDefault,
  });
  return prepareHostVerifier(options);
}

export default prepareHostVerification;
