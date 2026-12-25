import readString from "../../encoding/read/string.mjs";

function parseCertificateSignature(key, offset, signingKey) {
  if (!signingKey.length) throw new Error("invalid host certificate signature fields");
  const signature = readString(key, offset);
  if (signature.next !== key.length) throw new Error("invalid host certificate signature fields");
  const algorithm = readString(signature.value, 0);
  const payload = readString(signature.value, algorithm.next);
  if (!algorithm.value.length || !payload.value.length || payload.next !== signature.value.length)
    throw new Error("invalid host certificate signature fields");
  return signature.value;
}

export default parseCertificateSignature;
