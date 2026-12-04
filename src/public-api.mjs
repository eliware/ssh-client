import SshErrorImpl from "./errors/ssh-error.mjs";
import loadKeyImpl from "./keys/load-key.mjs";
import expandPathImpl from "./paths/expand-home-path.mjs";
import createHostVerifierImpl from "./security/known-hosts/verification/verifier.mjs";
import createPublicOperations from "./public-api/operations.mjs";

const { sshExec, connect, upload, download } = createPublicOperations();

export const SshError = SshErrorImpl;
export const loadKey = loadKeyImpl;
export const expandPath = expandPathImpl;
export const createHostVerifier = createHostVerifierImpl;
export { sshExec, connect, upload, download };
