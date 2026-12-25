import startShellTimeout from "../lifecycle/timeout.mjs";

function startShellControlTimeout(timeout, cancel) {
  return startShellTimeout(timeout, () => cancel("SSH_TIMEOUT", "SSH shell timed out"));
}

export default startShellControlTimeout;
