export function sshString(value) {
  const bytes = Buffer.isBuffer(value) ? value : Buffer.from(value);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(bytes.length);
  return Buffer.concat([length, bytes]);
}

export default function createHostCertificate(
  type,
  publicFields,
  {
    principals = ["router"],
    signingKey = "ca",
    signature = Buffer.concat([sshString("ssh-ed25519"), sshString("signature")]),
    critical = Buffer.alloc(0),
    extensions = Buffer.alloc(0),
    reserved = "",
  } = {},
) {
  const principalList = Buffer.concat(principals.map(sshString));
  const uint64 = (value) => {
    const bytes = Buffer.alloc(8);
    bytes.writeBigUInt64BE(BigInt(value));
    return bytes;
  };
  const uint32 = Buffer.alloc(4);
  uint32.writeUInt32BE(2);
  return Buffer.concat([
    sshString(type),
    sshString("nonce"),
    ...publicFields.map(sshString),
    uint64(7),
    uint32,
    sshString("key-id"),
    sshString(principalList),
    uint64(100),
    uint64(200),
    sshString(critical),
    sshString(extensions),
    sshString(reserved),
    sshString(signingKey),
    sshString(signature),
  ]);
}
