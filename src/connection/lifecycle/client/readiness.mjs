import SshError from "../../../errors/ssh-error.mjs";

const errorMessage = (cause) => cause?.message || String(cause);

function createReadinessHandlers(finish, isReady) {
  const error = (cause) => {
    if (!isReady())
      finish(new SshError(`SSH connection error: ${errorMessage(cause)}`, "SSH_CONNECTION", cause));
  };
  const end = () => {
    if (!isReady())
      finish(new SshError("SSH connection ended before setup completed", "SSH_CONNECTION"));
  };
  const close = () => {
    if (!isReady())
      finish(new SshError("SSH connection closed before setup completed", "SSH_CONNECTION"));
  };
  return {
    error,
    end,
    close,
  };
}

export default createReadinessHandlers;
