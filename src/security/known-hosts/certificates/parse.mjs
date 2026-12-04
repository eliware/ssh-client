import readString from "../encoding/read/string.mjs";
import readUint64 from "../encoding/read/uint64.mjs";
import readUint32 from "../encoding/read/uint32.mjs";
import readPrincipals from "./principals.mjs";
import validateSignatureFields from "./validate-signature-fields.mjs";
import parsePublicFields from "./public/fields.mjs";

const CERT_SUFFIX = "-cert-v01@openssh.com";

function parseCertificateFields(key) {
  let offset = 0;
  const type = readString(key, offset);
  offset = type.next;
  const typeText = type.value.toString();
  if (!typeText.endsWith(CERT_SUFFIX)) return null;
  const base = typeText.slice(0, -CERT_SUFFIX.length);
  offset = readString(key, offset).next;
  const parsedPublicFields = parsePublicFields(base, key, offset, typeText);
  const { publicFields } = parsedPublicFields;
  offset = parsedPublicFields.offset;
  const serial = readUint64(key, offset);
  offset = serial.next;
  const kind = readUint32(key, offset);
  offset = kind.next;
  offset = readString(key, offset).next;
  const principalField = readString(key, offset);
  offset = principalField.next;
  const after = readUint64(key, offset);
  offset = after.next;
  const before = readUint64(key, offset);
  offset = before.next;
  const critical = readString(key, offset);
  offset = critical.next;
  const extensions = readString(key, offset);
  offset = extensions.next;
  const reserved = readString(key, offset);
  if (reserved.value.length) throw new Error("unsupported host certificate reserved field");
  offset = reserved.next;
  const signingKey = readString(key, offset);
  offset = signingKey.next;
  const signed = key.subarray(0, offset);
  const signature = readString(key, offset);
  validateSignatureFields(key, signature, signingKey);
  return {
    typeText,
    base,
    publicFields,
    kind: kind.value,
    after: after.value,
    before: before.value,
    principals: readPrincipals(principalField.value),
    criticalOptions: critical.value,
    extensions: extensions.value,
    signed,
    signingKey: signingKey.value,
    signature: signature.value,
  };
}

export default parseCertificateFields;
