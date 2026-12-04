import { promises as fs } from "node:fs";
import { homedir } from "node:os";
import ssh2 from "@eliware/ssh2";
import createHostVerifier from "../../../security/known-hosts/verification/verifier.mjs";
import adaptHostVerifier from "../../../exec/options/adapt-host-verifier.mjs";

const { utils } = ssh2;

function prepareHostVerifier({
  hostVerifier,
  host,
  port,
  knownHosts,
  knownHostsPath,
  hostCaPath,
  clientIsDefault,
  fsLib = fs,
  homedirFn = homedir,
}) {
  if (!clientIsDefault && !hostVerifier && !knownHosts && !knownHostsPath && !hostCaPath)
    return undefined;
  return adaptHostVerifier(
    hostVerifier ||
      createHostVerifier({
        host,
        port,
        knownHosts,
        knownHostsPath,
        hostCaPath,
        fsLib,
        homedirFn,
        utils,
      }),
  );
}

export default prepareHostVerifier;
