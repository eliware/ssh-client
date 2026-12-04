function enforceOutputLimit({ state, maxOutput, current, chunkBytes, consumed, getChannel }) {
  if (state.truncated) return undefined;
  const remaining = maxOutput - current;
  if (current >= maxOutput) {
    state.truncated = true;
    getChannel()?.close?.();
    return undefined;
  }
  if (consumed === undefined) return remaining;
  if (current + consumed >= maxOutput || chunkBytes > remaining) {
    state.truncated = true;
    getChannel()?.close?.();
  }
  return remaining;
}

export default enforceOutputLimit;
