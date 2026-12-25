import SshError from "../../../../errors/ssh-error.mjs";

function rejectConnectionCloseError(reject, error) {
  reject(
    new SshError("SSH connection close failed", "SSH_CONNECTION", error, {
      operation: "close",
      phase: "cleanup",
    }),
  );
}

export default rejectConnectionCloseError;
