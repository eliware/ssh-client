import SshError from "../../../../errors/ssh-error.mjs";

function createConnectionCloseError(error) {
  return new SshError("SSH connection close failed", "SSH_CONNECTION", error, {
    operation: "close",
    phase: "cleanup",
  });
}

export default createConnectionCloseError;
