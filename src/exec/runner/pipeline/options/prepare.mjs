import SshError from "../../../../errors.mjs";
import prepareExecutionSecurity from "../../../options/security.mjs";
import validateOptions from "../../../options/validation.mjs";

export default async function prepareExecutionOptions(options, defaultClient, validationOptions) {
  validateOptions(validationOptions);
  const security = await prepareExecutionSecurity(options, defaultClient);
  if (options.signal?.aborted)
    throw new SshError("SSH operation cancelled", "SSH_CANCELLED", undefined, {
      operation: "exec",
      phase: "options",
    });
  return security;
}
