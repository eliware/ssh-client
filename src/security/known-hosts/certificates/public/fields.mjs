import readString from "../../encoding/read/string.mjs";

function parsePublicFields(base, key, offset, typeText) {
  const publicFields = [];
  if (base === "ssh-ed25519") {
    const field = readString(key, offset);
    offset = field.next;
    publicFields.push(field.value);
  } else if (base === "ssh-rsa") {
    const exponent = readString(key, offset);
    offset = exponent.next;
    const modulus = readString(key, offset);
    offset = modulus.next;
    publicFields.push(exponent.value, modulus.value);
  } else if (base.startsWith("ecdsa-sha2-")) {
    const curve = readString(key, offset);
    if (curve.value.toString() !== base.slice("ecdsa-sha2-".length))
      throw new Error("host certificate curve does not match its key type");
    offset = curve.next;
    const point = readString(key, offset);
    offset = point.next;
    publicFields.push(curve.value, point.value);
  } else throw new Error(`unsupported host certificate type: ${typeText}`);
  return { publicFields, offset };
}

export default parsePublicFields;
