import fitBytes from "./decode.mjs";
import enforceOutputLimit from "./limit.mjs";

function appendOutput(state, target, data, maxOutput, getChannel) {
  const bytes = Buffer.from(data);
  const current = state.stdoutBytes + state.stderrBytes;
  const remaining = enforceOutputLimit({ state, maxOutput, current, getChannel });
  if (remaining === undefined) return;
  const value = fitBytes(bytes, remaining);
  const consumed = Buffer.byteLength(value);
  state.merged += value;
  if (target === "stdout") {
    state.stdout += value;
    state.stdoutBytes += consumed;
  } else {
    state.stderr += value;
    state.stderrBytes += consumed;
  }
  enforceOutputLimit({
    state,
    maxOutput,
    current,
    chunkBytes: bytes.length,
    consumed,
    getChannel,
  });
}

export default appendOutput;
