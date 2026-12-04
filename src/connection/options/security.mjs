import prepareAuthentication from "./security/authentication.mjs";
import prepareHostVerification from "./security/host-verification.mjs";

async function prepareSecurity(options) {
  const verifier = prepareHostVerification(options);
  const authentication = await prepareAuthentication(options);
  return { ...authentication, verifier, hostVerifier: verifier };
}

export default prepareSecurity;
