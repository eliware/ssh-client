import createCommandChannelHandler from "./settlement/channel.mjs";
import createCommandFailureSettlement from "./settlement/failure.mjs";
import invokeCommand from "./settlement/invocation.mjs";
import createCommandTimeoutSettlement from "./settlement/timeout.mjs";

function createCommandSettlement({ context, command, output, started, next, channel, timer }) {
  let completed = false;
  const isCompleted = () => completed;
  const markCompleted = () => {
    completed = true;
  };
  const fail = createCommandFailureSettlement({ context, timer, isCompleted, markCompleted });
  const done = createCommandChannelHandler({
    context,
    command,
    output,
    started,
    next,
    channel,
    timer,
    isCompleted,
    markCompleted,
    fail,
  });
  return {
    done,
    timeout: createCommandTimeoutSettlement(context, markCompleted),
    invoke: (invocation) => invokeCommand({ invocation, done, fail, isCompleted, timer, context }),
  };
}

export default createCommandSettlement;
