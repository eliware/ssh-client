import prepareAuthentication from "./authentication.mjs";
import prepareHostVerification from "./host-verification.mjs";
import validateHostVerificationPolicy from "./verification-policy.mjs";

async function prepareSecurity(options) {
  validateHostVerificationPolicy(options);
  const verifier = prepareHostVerification(options);
  const authentication = await prepareAuthentication(options);
  return { ...authentication, verifier, hostVerifier: verifier };
}

export default prepareSecurity;
