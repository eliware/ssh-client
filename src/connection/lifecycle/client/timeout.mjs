import SshError from "../../../errors/ssh-error.mjs";
import startConnectionLifecycleTimeout from "../timeout.mjs";
import stopClient from "../../../connection/transport/stop-client.mjs";

function startClientTimeout(client, timeout, finish) {
  return startConnectionLifecycleTimeout(timeout, () => {
    finish(new SshError("SSH connection timed out", "SSH_TIMEOUT"));
    stopClient(client);
  });
}

export default startClientTimeout;
