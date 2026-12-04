import SshError from "../../errors/ssh-error.mjs";

function validateCmdEnvironment(entries) {
  if (entries.some(([, value]) => /[%!"&|<>^()\r\n]/.test(String(value))))
    throw new SshError(
      "cmd environment values contain unsupported command characters",
      "SSH_INVALID_OPTIONS",
    );
}

export default validateCmdEnvironment;
