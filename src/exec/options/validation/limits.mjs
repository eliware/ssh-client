import SshError from "../../../errors.mjs";

function validateExecutionLimits({ port, maxOutput, connectTimeout, commandTimeout }) {
  if (!Number.isInteger(port) || port < 1 || port > 65535)
    throw new SshError("TCP endpoint number must be valid", "SSH_INVALID_OPTIONS");
  if (!Number.isFinite(maxOutput) || maxOutput <= 0)
    throw new SshError("maxOutput must be a positive number", "SSH_INVALID_OPTIONS");
  if (!Number.isFinite(connectTimeout) || connectTimeout <= 0)
    throw new SshError("connectTimeout must be positive", "SSH_INVALID_OPTIONS");
  if (!Number.isFinite(commandTimeout) || commandTimeout < 0)
    throw new SshError("commandTimeout must be non-negative", "SSH_INVALID_OPTIONS");
}

export default validateExecutionLimits;
