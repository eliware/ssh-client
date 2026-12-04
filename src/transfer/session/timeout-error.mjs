import SshError from "../../errors/ssh-error.mjs";

export default function timeoutError(operation) {
  return new SshError(`${operation} timed out`, "SSH_TIMEOUT", undefined, {
    operation,
    phase: "transfer",
  });
}
