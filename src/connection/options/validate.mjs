import SshError from "../../errors/ssh-error.mjs";
import defaultConnectionPort from "./defaults.mjs";
import validateConnectionLimits from "./limits.mjs";

function validateConnectionOptions(options, connectTimeout) {
  if (!options.host) throw new SshError("host is required", "SSH_INVALID_OPTIONS");
  const port = defaultConnectionPort(options.port);
  validateConnectionLimits({ port, connectTimeout });
}

export default validateConnectionOptions;
