import SshError from "../../errors.mjs";

export default function cancellationError(operation) {
  return new SshError(`${operation} cancelled`, "SSH_CANCELLED", undefined, {
    operation,
    phase: "transfer",
  });
}
