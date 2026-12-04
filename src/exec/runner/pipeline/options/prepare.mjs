import SshError from "../../../../errors/ssh-error.mjs";
import prepareExecutionSecurity from "../../../options/security.mjs";
import validateOptions from "../../../options/validation.mjs";
import validateExecutionMode from "../../../options/mode.mjs";

export default async function prepareExecutionOptions(options, defaultClient, validationOptions) {
  validateOptions(validationOptions);
  validateExecutionMode(validationOptions.shell);
  const security = await prepareExecutionSecurity(options, defaultClient);
  if (options.signal?.aborted)
    throw new SshError("SSH operation cancelled", "SSH_CANCELLED", undefined, {
      operation: "exec",
      phase: "options",
    });
  return security;
}
