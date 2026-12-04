import SshError from "../../errors/ssh-error.mjs";

function validateCmdEnvironment(entries) {
  if (entries.some(([, value]) => /[%!]/.test(String(value))))
    throw new SshError(
      "cmd environment values cannot contain expansion characters",
      "SSH_INVALID_OPTIONS",
    );
}

export default validateCmdEnvironment;
