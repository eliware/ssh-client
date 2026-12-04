import appendOutput from "./append.mjs";
import enforceOutputLimit from "./limit.mjs";

function collectOutput({ state, target, data, maxOutput, getChannel, onLimit }) {
  const truncated = state.truncated;
  const current = state.stdoutBytes + state.stderrBytes;
  const remaining = enforceOutputLimit({ state, maxOutput, current, getChannel });
  if (remaining === undefined) return;
  const { chunkBytes, consumed } = appendOutput(state, target, data, remaining);
  enforceOutputLimit({ state, maxOutput, current, chunkBytes, consumed, getChannel });
  if (!truncated && state.truncated) onLimit?.();
}

export default collectOutput;
