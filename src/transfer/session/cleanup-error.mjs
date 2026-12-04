import SshError from "../../errors/ssh-error.mjs";

function createCleanupError(operation, cause) {
  return new SshError(`${operation} session close failed`, "SSH_SFTP", cause, {
    operation,
    phase: "cleanup",
  });
}

export default createCleanupError;
