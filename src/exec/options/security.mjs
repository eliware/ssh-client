import SshError from "../../errors/ssh-error.mjs";
import prepareConnectionSecurity from "../../connection/options/prepare-connection-security.mjs";

async function prepareExecutionSecurity(options, defaultClient) {
  try {
    return await prepareConnectionSecurity(options, defaultClient);
  } catch (error) {
    throw new SshError(error.message, "SSH_INVALID_OPTIONS", error);
  }
}

export default prepareExecutionSecurity;
