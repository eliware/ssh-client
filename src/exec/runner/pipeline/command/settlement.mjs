import startCommandChannel from "./start-channel.mjs";
import createPipelineError from "../errors.mjs";

function createCommandSettlement({ context, command, output, started, next, channel, timer }) {
  let completed = false;
  let activeStream;
  let channelStarted = false;
  const fail = (error) => {
    if (completed || context.isSettled()) return;
    completed = true;
    timer.clear();
    context.setCommandStarting(false);
    context.finish(createPipelineError("channel", error));
  };
  const done = (error, stream) => {
    context.setCommandStarting(false);
    if (context.isSettled() || completed || channelStarted) {
      if (stream !== activeStream) stream?.close?.();
      return;
    }
    if (error) return fail(error);
    channelStarted = true;
    activeStream = stream;
    startCommandChannel({
      channel,
      stream,
      output,
      context,
      command,
      started,
      timer,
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
