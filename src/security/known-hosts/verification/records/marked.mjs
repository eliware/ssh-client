function validateMarkedRecord(fields, marker, utils) {
  if (fields.length < 4 || !["@revoked", "@cert-authority"].includes(marker))
    return { invalid: true };
  const keyRecord = `${fields[2]} ${fields[3]}`;
  try {
    if (!utils.parseKey(keyRecord)?.getPublicSSH?.()) return { invalid: true };
  } catch {
    return { invalid: true };
  }
  return { invalid: false, keyRecord };
}

export default validateMarkedRecord;
