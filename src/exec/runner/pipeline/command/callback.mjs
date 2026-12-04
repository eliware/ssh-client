import attachCommandChannel from "./channel.mjs";
import createPipelineError from "../errors.mjs";
import createCommandTimer from "./timer.mjs";

function createCommandCallback({
  context,
  command,
  output,
  started,
  next,
  channel = { value: undefined },
}) {
  let completed = false;
  const timer = createCommandTimer(
    { ...context, getCommandChannel: () => channel.value },
    (error) => {
      completed = true;
      context.finish(error);
    },
  );
  const done = (error, stream) => {
    context.setCommandStarting(false);
    if (context.isSettled() || completed) {
      stream?.close?.();
      return;
    }
    if (error) return context.finish(createPipelineError("channel", error));
    channel.value = stream;
    attachCommandChannel({
      stream,
      output,
      context,
      command,
      started,
      commandTimer: timer,
      isCompleted: () => completed,
      markCompleted: () => {
        completed = true;
      },
      next,
    });
  };
  return {
    done,
    finishInvocation() {
      if (completed) timer.clear();
      context.setCommandStarting(false);
    },
    fail(error) {
      timer.clear();
      context.finish(createPipelineError("channel", error));
    },
  };
}

export default createCommandCallback;
