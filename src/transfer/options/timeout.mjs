import SshError from "../../errors/ssh-error.mjs";

function validateTransferTimeout(config, operation) {
  if (!Number.isFinite(config.timeout ?? 0) || (config.timeout ?? 0) < 0)
    throw new SshError(
      `${operation} timeout must be non-negative`,
      "SSH_INVALID_OPTIONS",
      undefined,
      { operation, phase: "options" },
    );
}

export default validateTransferTimeout;
