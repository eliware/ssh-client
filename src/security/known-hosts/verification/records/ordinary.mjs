function validateOrdinaryRecord(fields, utils) {
  if (fields.length < 3) return { invalid: true };
  const keyRecord = `${fields[1]} ${fields[2]}`;
  try {
    if (!utils.parseKey(keyRecord)?.getPublicSSH?.()) return { invalid: true };
  } catch {
    return { invalid: true };
  }
  return { invalid: false, keyRecord };
}

export default validateOrdinaryRecord;
