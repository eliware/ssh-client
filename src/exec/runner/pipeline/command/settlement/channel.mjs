import startCommandChannel from "../start-channel.mjs";

function createCommandChannelHandler({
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
}) {
  let activeStream;
  let channelStarted = false;
  return (error, stream) => {
    context.setCommandStarting(false);
    if (context.isSettled() || isCompleted() || channelStarted) {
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
      isCompleted,
      markCompleted,
      next,
    });
  };
}

export default createCommandChannelHandler;
