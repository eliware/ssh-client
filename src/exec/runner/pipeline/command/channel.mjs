import attachChannel from "../../../commands/channel.mjs";
import handleCommandClose from "./close.mjs";
import settleCommandError from "./errors.mjs";

function attachCommandChannel({
  stream,
  output,
  context,
  command,
  started,
  commandTimer,
  isCompleted,
  markCompleted,
  next,
}) {
  const onClose = (closeCode, closeSignal) =>
    handleCommandClose({
      context,
      output,
      command,
      started,
      getState: () => state,
      closeCode,
      closeSignal,
      commandTimer,
      isCompleted,
      markCompleted,
      next,
    });
  const state = attachChannel(stream, {
    output,
    onClose,
    onError: (error) =>
      settleCommandError("command", context, error, commandTimer, isCompleted, markCompleted),
    onStderrError: (error) =>
      settleCommandError("stderr", context, error, commandTimer, isCompleted, markCompleted),
  });
  output.onLimit?.(() => onClose(state.exitCode, state.exitSignal));
  if (stream.destroyed || stream.closed) onClose(state.exitCode, state.exitSignal);
  return state;
}

export default attachCommandChannel;
