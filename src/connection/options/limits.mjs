import SshError from "../../errors.mjs";

function validateConnectionLimits({ port, connectTimeout }, checks = ["port", "connectTimeout"]) {
  if (checks.includes("port") && (!Number.isInteger(port) || port < 1 || port > 65535))
    throw new SshError("TCP endpoint number must be valid", "SSH_INVALID_OPTIONS");
  if (
    checks.includes("connectTimeout") &&
    (!Number.isFinite(connectTimeout) || connectTimeout <= 0)
  )
    throw new SshError("connectTimeout must be positive", "SSH_INVALID_OPTIONS");
}

export default validateConnectionLimits;
