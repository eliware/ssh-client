import SshError from "../../errors/ssh-error.mjs";

export default function validateExecutionMode(shell) {
  if (shell)
    throw new SshError(
      "sshExec does not support shell. Use connect().shell() to open a shell.",
      "SSH_INVALID_OPTIONS",
    );
}
