import SshError from "../../../errors/ssh-error.mjs";
import validateConnectionLimits from "../../../connection/options/limits.mjs";

function validateExecutionLimits({ port, maxOutput, connectTimeout, commandTimeout }) {
  validateConnectionLimits({ port, connectTimeout });
  if (!Number.isFinite(maxOutput) || maxOutput <= 0)
    throw new SshError("maxOutput must be a positive number", "SSH_INVALID_OPTIONS");
  if (!Number.isFinite(commandTimeout) || commandTimeout < 0)
    throw new SshError("commandTimeout must be non-negative", "SSH_INVALID_OPTIONS");
}

export default validateExecutionLimits;
