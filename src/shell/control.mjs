import SshError from "../errors/ssh-error.mjs";
import attachShellCancellation from "./lifecycle/cancellation.mjs";
import clearShellControl from "./lifecycle/cleanup.mjs";
import startShellControlTimeout from "./control/timeout.mjs";

function createShellControl(client, signal, timeout, onCancel) {
  let timer;
  let settled = false;
  const abort = () => cancel("SSH_CANCELLED", "SSH shell cancelled");
  const cancel = (code, message) => {
    if (settled) return;
    settled = true;
    clearShellControl(timer, signal, abort);
    try {
      client.end();
    } catch {}
    onCancel(new SshError(message, code, undefined, { operation: "shell", phase: "setup" }));
  };
  const start = () => {
    if (!attachShellCancellation(signal, abort)) return false;
    timer = startShellControlTimeout(timeout, cancel);
    return true;
  };
  const stop = () => clearShellControl(timer, signal, abort);
  return {
    start,
    stop,
    cancel,
    isSettled: () => settled,
    settle: () => {
      settled = true;
      stop();
    },
  };
}

export default createShellControl;
