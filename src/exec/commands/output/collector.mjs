import createOutputState from "./state.mjs";
import appendOutput from "./append.mjs";
import enforceOutputLimit from "./limit.mjs";

function createOutputCollector(maxOutput, getChannel) {
  const state = createOutputState();
  let onLimit;
  return {
    add(target, data) {
      const truncated = state.truncated;
      const current = state.stdoutBytes + state.stderrBytes;
      const remaining = enforceOutputLimit({ state, maxOutput, current, getChannel });
      if (remaining === undefined) return;
      const { chunkBytes, consumed } = appendOutput(state, target, data, remaining);
      enforceOutputLimit({ state, maxOutput, current, chunkBytes, consumed, getChannel });
      if (!truncated && state.truncated) onLimit?.();
    },
    onLimit(handler) {
      onLimit = handler;
      if (state.truncated) handler();
    },
    get stdout() {
      return state.stdout;
    },
    get stderr() {
      return state.stderr;
    },
    get merged() {
      return state.merged;
    },
    get truncated() {
      return state.truncated;
    },
  };
}

export default createOutputCollector;
