import parseCertificateFields from "./certificates/parse.mjs";
import extractCertificatePublicKey from "./certificates/public-key.mjs";
import validateCertificateOptions from "./certificates/options.mjs";

function parseCertificate(key) {
  const parsed = parseCertificateFields(key);
  if (!parsed) return null;
  validateCertificateOptions(parsed.criticalOptions, parsed.extensions);
  return { ...parsed, hostKey: extractCertificatePublicKey(parsed.base, parsed.publicFields) };
}

export default parseCertificate;
