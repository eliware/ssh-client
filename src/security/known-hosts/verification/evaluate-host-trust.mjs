import verifyCertificate from "./certificate-verification.mjs";
import readAuthorities from "./records/load-authorities.mjs";
import sameKey from "./keys.mjs";
import evaluateRecords from "./records/evaluate.mjs";
import readHostText from "./read-host-text.mjs";
import normalizePresentedKey from "./normalize-presented-key.mjs";

export default async function evaluateHostTrust(
  key,
  { knownHosts, knownHostsPath, hostCaPath, fsLib, homedirFn, hosts, utils },
) {
  let accepted = false;
  try {
    const text = await readHostText({ knownHosts, knownHostsPath, fsLib, homedirFn });
    const { actual, certificate: cert } = normalizePresentedKey(key, utils);
    const records = evaluateRecords(text, hosts, actual, cert, utils);
    if (records.invalid || records.revoked.some((record) => sameKey(record, actual, utils)))
      return false;
    accepted = records.accepted;
    const fileAuthorities =
      !accepted && cert && hostCaPath
        ? await readAuthorities(hostCaPath, fsLib, homedirFn, utils)
        : [];
    if (!accepted && cert)
      accepted = [...records.authorities, ...fileAuthorities].some((ca) =>
        verifyCertificate(cert, ca, utils, hosts),
      );
  } catch {}
  return accepted;
}
