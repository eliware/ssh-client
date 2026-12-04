import validateHostVerificationPolicy from "../verification-policy.mjs";
import prepareHostVerifier from "./verifier.mjs";

function prepareHostVerification(options) {
  validateHostVerificationPolicy({
    hostVerifier: options.hostVerifier,
    knownHosts: options.knownHosts,
    knownHostsPath: options.knownHostsPath,
    hostCaPath: options.hostCaPath,
    clientIsDefault: options.clientIsDefault,
    requireVerification: options.requireVerification,
  });
  return prepareHostVerifier(options);
}

export default prepareHostVerification;
