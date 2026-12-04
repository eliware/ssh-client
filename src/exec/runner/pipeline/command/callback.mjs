import createCommandTimer from "./timer.mjs";
import createCommandSettlement from "./settlement.mjs";

function createCommandCallback({
  context,
  command,
  output,
  started,
  next,
  channel = { value: undefined },
}) {
  let settlement;
  const timer = createCommandTimer(
    { ...context, getCommandChannel: () => channel.value },
    (error) => settlement.timeout(error),
  );
  settlement = createCommandSettlement({ context, command, output, started, next, channel, timer });
  return settlement;
}

export default createCommandCallback;
