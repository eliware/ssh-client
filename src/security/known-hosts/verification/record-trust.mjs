import sameKey from "./keys.mjs";

function decideRecordTrust(records, actual, certificate, utils) {
  const accepted = records.keys.some((record) => sameKey(record, actual, utils));
  const revoked = records.revoked.some((record) => sameKey(record, actual, utils));
  return {
    rejected: records.invalid || revoked,
    accepted: accepted && !certificate,
    authorities: records.authorities,
  };
}

export default decideRecordTrust;
