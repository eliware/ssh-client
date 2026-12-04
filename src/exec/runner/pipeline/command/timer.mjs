import SshError from "../../../../errors/ssh-error.mjs";
import stopClient from "../../../../connection/transport/stop-client.mjs";

function startCommandTimeout(context, onTimeout) {
  if (context.commandTimeout <= 0) return undefined;
  return setTimeout(() => {
    onTimeout(
      new SshError("SSH command timed out", "SSH_COMMAND_TIMEOUT", undefined, {
        operation: "exec",
        phase: "command",
      }),
    );
    context.getCommandChannel()?.close?.();
    if (context.keepAlive) stopClient(context.conn);
  }, context.commandTimeout);
}

function createCommandTimer(context, onTimeout) {
  let cleared = false;
  const timer = startCommandTimeout(context, onTimeout);
  context.setActiveTimer(timer);
  return {
    timer,
    clear() {
      if (cleared) return;
      cleared = true;
      clearTimeout(timer);
      context.clearActiveTimer(timer);
    },
  };
}

export default createCommandTimer;
