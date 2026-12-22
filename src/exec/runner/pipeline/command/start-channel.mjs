import attachCommandChannel from "./channel.mjs";

function startCommandChannel({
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
}) {
  channel.value = stream;
  attachCommandChannel({
    stream,
    output,
    context,
    command,
    started,
    commandTimer: timer,
    isCompleted,
    markCompleted,
    next,
  });
}

export default startCommandChannel;
