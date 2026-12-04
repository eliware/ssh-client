function validateSignatureFields(key, signature, signingKey) {
  if (signature.next !== key.length || !signingKey.value.length)
    throw new Error("invalid host certificate signature fields");
}

export default validateSignatureFields;
