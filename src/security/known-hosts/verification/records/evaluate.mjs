import matchesList from "../../matching/list.mjs";
import parseRecordLine from "./line.mjs";
import validateRecordFields from "./parse.mjs";

function evaluateRecords(text, hosts, utils) {
  const keys = [];
  const authorities = [];
  const revoked = [];
  for (const line of text.split(/\r?\n/)) {
    const record = parseRecordLine(line);
    if (!record || !matchesList(record.patterns, hosts)) continue;
    const parsed = validateRecordFields(record, utils);
    if (parsed.invalid) return { invalid: true };
    if (record.marker === "@revoked") {
      revoked.push(parsed.keyRecord);
      continue;
    }
    if (record.marker === "@cert-authority") {
      authorities.push(parsed.keyRecord);
      continue;
    }
    keys.push(parsed.keyRecord);
  }
  return { keys, authorities, revoked, invalid: false };
}

export default evaluateRecords;
