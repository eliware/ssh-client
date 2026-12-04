import SshError from "../../errors/ssh-error.mjs";

export default function normalizeTransferError(operation, error) {
  if (error instanceof SshError) return error;
  return new SshError(
    `${operation} failed: ${error?.message || String(error)}`,
    "SSH_TRANSFER",
    error,
    {
      operation,
      phase: "transfer",
    },
  );
}
