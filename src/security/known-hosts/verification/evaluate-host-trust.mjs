import evaluateRecords from "./records/evaluate.mjs";
import readHostText from "./read-host-text.mjs";
import normalizePresentedKey from "./normalize-presented-key.mjs";
import decideRecordTrust from "./record-trust.mjs";
import verifyCertificateAuthorities from "./certificate/authorities.mjs";
import rejectUntrustedOnFailure from "./failure-boundary.mjs";

export default async function evaluateHostTrust(
  key,
  { knownHosts, knownHostsPath, hostCaPath, fsLib, homedirFn, hosts, host, utils },
) {
  return rejectUntrustedOnFailure(async () => {
    const text = await readHostText({ knownHosts, knownHostsPath, fsLib, homedirFn });
    const { actual, certificate } = normalizePresentedKey(key, utils);
    const records = evaluateRecords(text, hosts, utils);
    const decision = decideRecordTrust(records, actual, certificate, utils);
    if (decision.rejected) return false;
    const hostIdentities = [...new Set([host, ...hosts])];
    return Boolean(
      decision.accepted ||
      (certificate &&
        (await verifyCertificateAuthorities(certificate, decision.authorities, {
          hostCaPath,
          fsLib,
          homedirFn,
          utils,
          hosts,
          hostIdentities,
        }))),
    );
  });
}
