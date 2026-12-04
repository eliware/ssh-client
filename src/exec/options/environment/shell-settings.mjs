import SshError from "../../../errors/ssh-error.mjs";

function validateShellSettings(cwd, envFallback) {
  if (cwd !== undefined && (typeof cwd !== "string" || !/^[A-Za-z0-9_ ./\\:-]+$/.test(cwd)))
    throw new SshError("cwd contains unsupported shell characters", "SSH_INVALID_OPTIONS");
  if (envFallback !== undefined && !["posix", "powershell", "cmd"].includes(envFallback))
    throw new SshError("envFallback must be posix, powershell, or cmd", "SSH_INVALID_OPTIONS");
}

export default validateShellSettings;
