import readString from "../encoding/read/string.mjs";

function validateSignatureFields(key, signature, signingKey) {
  if (signature.next !== key.length || !signingKey.value.length)
    throw new Error("invalid host certificate signature fields");
  const algorithm = readString(signature.value, 0);
  const payload = readString(signature.value, algorithm.next);
  if (!algorithm.value.length || !payload.value.length || payload.next !== signature.value.length)
    throw new Error("invalid host certificate signature fields");
}

export default validateSignatureFields;
