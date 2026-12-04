const ecdsaHash = {
  "ecdsa-sha2-nistp256": "sha256",
  "ecdsa-sha2-nistp384": "sha384",
  "ecdsa-sha2-nistp521": "sha512",
};

function selectCertificateSignaturePolicy(name) {
  if (name === "ssh-ed25519") return { keyType: name };
  if (name === "rsa-sha2-256") return { keyType: "ssh-rsa", hash: "sha256" };
  if (name === "rsa-sha2-512") return { keyType: "ssh-rsa", hash: "sha512" };
  if (Object.hasOwn(ecdsaHash, name)) return { keyType: name, hash: ecdsaHash[name] };
  return undefined;
}

export default selectCertificateSignaturePolicy;
