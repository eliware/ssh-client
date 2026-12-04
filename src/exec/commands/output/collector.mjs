import createOutputState from "./state.mjs";
import collectOutput from "./collect.mjs";

function createOutputCollector(maxOutput, getChannel) {
  const state = createOutputState();
  let onLimit;
  return {
    add(target, data) {
      collectOutput({ state, target, data, maxOutput, getChannel, onLimit });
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
