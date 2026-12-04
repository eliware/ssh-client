import readString from "../../encoding/read/string.mjs";
import selectCertificateSignaturePolicy from "./signature-policy.mjs";

const MAX_TIME = 0xffffffffffffffffn;
function verifyCertificate(
  cert,
  caText,
  utils,
  hostIdentities,
  now = BigInt(Math.floor(Date.now() / 1000)),
) {
  const ca = utils.parseKey(caText);
  if (!ca?.verify || !ca?.getPublicSSH) return false;
  if (
    !ca.getPublicSSH().equals(cert.signingKey) ||
    cert.kind !== 2 ||
    cert.after > now ||
    (cert.before !== MAX_TIME && cert.before <= now)
  )
    return false;
  if (!cert.principals.some((principal) => hostIdentities.includes(principal))) return false;
  const algorithm = readString(cert.signature, 0);
  const signature = readString(cert.signature, algorithm.next);
  if (signature.next !== cert.signature.length) return false;
  const name = algorithm.value.toString();
  const policy = selectCertificateSignaturePolicy(name);
  if (!policy || ca.type !== policy.keyType) return false;
  if (policy.hash) return ca.verify(cert.signed, signature.value, policy.hash) === true;
  return ca.verify(cert.signed, signature.value) === true;
}

export default verifyCertificate;
