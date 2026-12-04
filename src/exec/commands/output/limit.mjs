function enforceOutputLimit({ state, maxOutput, current, chunkBytes, consumed, getChannel }) {
  if (state.truncated) return undefined;
  const remaining = maxOutput - current;
  if (current >= maxOutput) {
    if (chunkBytes > 0) {
      state.truncated = true;
      getChannel()?.close?.();
    }
    return undefined;
  }
  if (consumed === undefined) return remaining;
  if (chunkBytes > consumed) {
    state.truncated = true;
    getChannel()?.close?.();
  }
  return remaining;
}

export default enforceOutputLimit;
