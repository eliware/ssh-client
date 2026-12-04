import appendOutput from "./append.mjs";
import enforceOutputLimit from "./limit.mjs";
import notifyOutputLimit from "./limit-notification.mjs";

function collectOutput({ state, target, data, maxOutput, getChannel, onLimit }) {
  const truncated = state.truncated;
  const current = state.stdoutBytes + state.stderrBytes;
  const remaining = enforceOutputLimit({
    state,
    maxOutput,
    current,
    chunkBytes: Buffer.byteLength(Buffer.from(data)),
    getChannel,
  });
  if (remaining === undefined) return;
  const { chunkBytes, consumed } = appendOutput(state, target, data, remaining);
  enforceOutputLimit({ state, maxOutput, current, chunkBytes, consumed, getChannel });
  notifyOutputLimit(truncated, state, onLimit);
}

export default collectOutput;
