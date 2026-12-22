import SshError from "../../errors/ssh-error.mjs";

function selectConnectionUsername(username) {
  if (username === "") throw new SshError("username must not be empty", "SSH_INVALID_OPTIONS");
  return username ?? process.env.USER;
}

export default selectConnectionUsername;
