import SshError from "../../../errors/ssh-error.mjs";

function validateCommands(host, commands) {
  if (!host || !Array.isArray(commands))
    throw new SshError("host and commands[] are required", "SSH_INVALID_OPTIONS");
  if (!commands.every((command) => typeof command === "string"))
    throw new SshError("commands[] must contain only strings", "SSH_INVALID_OPTIONS");
}

export default validateCommands;
