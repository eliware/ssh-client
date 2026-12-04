import prepareAuthentication from "./authentication.mjs";
import prepareHostVerification from "./host-verification.mjs";

async function prepareSecurity(options) {
  const verifier = prepareHostVerification(options);
  const authentication = await prepareAuthentication(options);
  return { ...authentication, verifier, hostVerifier: verifier };
}

export default prepareSecurity;
