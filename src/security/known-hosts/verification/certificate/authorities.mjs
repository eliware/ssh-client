import readAuthorities from "../records/load-authorities.mjs";
import verifyCertificate from "./verification.mjs";

async function verifyCertificateAuthorities(
  certificate,
  authorities,
  { hostCaPath, fsLib, homedirFn, utils, hostIdentities },
) {
  const fileAuthorities =
    hostCaPath && certificate ? await readAuthorities(hostCaPath, fsLib, homedirFn, utils) : [];
  return [...authorities, ...fileAuthorities].some((authority) =>
    verifyCertificate(certificate, authority, utils, hostIdentities),
  );
}

export default verifyCertificateAuthorities;
