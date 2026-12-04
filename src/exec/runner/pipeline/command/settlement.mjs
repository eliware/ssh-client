import attachCommandChannel from "./channel.mjs";
import createPipelineError from "../errors.mjs";

function createCommandSettlement({ context, command, output, started, next, channel, timer }) {
  let completed = false;
  const fail = (error) => {
    if (completed || context.isSettled()) return;
    completed = true;
    timer.clear();
    context.setCommandStarting(false);
    context.finish(createPipelineError("channel", error));
  };
  const done = (error, stream) => {
    context.setCommandStarting(false);
    if (context.isSettled() || completed) {
      stream?.close?.();
      return;
    }
    if (error) return fail(error);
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
    timeout(error) {
      completed = true;
      context.finish(error);
    },
    invoke(invocation) {
      try {
        invocation(done);
      } catch (error) {
        fail(error);
      } finally {
        if (completed) timer.clear();
        context.setCommandStarting(false);
      }
    },
  };
}

export default createCommandSettlement;
