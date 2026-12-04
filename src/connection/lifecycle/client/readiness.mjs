import SshError from "../../../errors/ssh-error.mjs";

const errorMessage = (cause) => cause?.message || String(cause);

function createReadinessHandlers(client, finish) {
  let connecting = false;
  let connectionStarted = false;
  let readyReceived = false;
  const ready = () => {
    readyReceived = true;
    if (connectionStarted && !connecting) finish();
  };
  const error = (cause) => {
    if (!readyReceived)
      finish(new SshError(`SSH connection error: ${errorMessage(cause)}`, "SSH_CONNECTION", cause));
  };
  const end = () => {
    if (!readyReceived)
      finish(new SshError("SSH connection ended before setup completed", "SSH_CONNECTION"));
  };
  const close = () => {
    if (!readyReceived)
      finish(new SshError("SSH connection closed before setup completed", "SSH_CONNECTION"));
  };
  return {
    ready,
    error,
    end,
    close,
    connect(config) {
      connectionStarted = true;
      connecting = true;
      try {
        client.connect(config);
        connecting = false;
        if (readyReceived) finish();
      } catch (cause) {
        connecting = false;
        if (readyReceived) finish();
        else error(cause);
      }
    },
  };
}

export default createReadinessHandlers;
