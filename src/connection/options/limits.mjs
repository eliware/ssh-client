import SshError from "../../errors/ssh-error.mjs";

function validateConnectionLimits({ port, connectTimeout }) {
  if (!Number.isInteger(port) || port < 1 || port > 65535)
    throw new SshError("TCP endpoint number must be valid", "SSH_INVALID_OPTIONS");
  if (!Number.isFinite(connectTimeout) || connectTimeout <= 0)
    throw new SshError("connectTimeout must be positive", "SSH_INVALID_OPTIONS");
}

export default validateConnectionLimits;
