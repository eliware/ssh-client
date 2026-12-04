import fitBytes from "./decode.mjs";

function appendOutput(state, target, data, remaining) {
  const bytes = Buffer.from(data);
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
  return { chunkBytes: bytes.length, consumed };
}

export default appendOutput;
