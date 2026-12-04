import SshError from "../../../errors/ssh-error.mjs";

function normalizeShellStreamError(error) {
  return new SshError(`SSH shell error: ${error.message || String(error)}`, "SSH_SHELL", error, {
    operation: "shell",
    phase: "stream",
  });
}

export default normalizeShellStreamError;
