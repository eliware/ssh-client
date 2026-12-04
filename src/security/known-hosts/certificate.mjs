import parseCertificateFields from "./certificates/parse.mjs";
import extractCertificatePublicKey from "./certificates/public-key.mjs";

function parseCertificate(key) {
  const parsed = parseCertificateFields(key);
  if (!parsed) return null;
  return { ...parsed, hostKey: extractCertificatePublicKey(parsed.base, parsed.publicFields) };
}

export default parseCertificate;
