import readString from "../encoding/read/string.mjs";

function readCertificateOptionFields(field) {
  let offset = 0;
  const names = new Set();
  while (offset < field.length) {
    const name = readString(field, offset);
    offset = name.next;
    const value = readString(field, offset);
    offset = value.next;
    const text = name.value.toString();
    if (!text || names.has(text)) throw new Error("invalid host certificate options");
    names.add(text);
  }
}

export default readCertificateOptionFields;
