function notifyOutputLimit(previouslyTruncated, state, onLimit) {
  if (!previouslyTruncated && state.truncated) onLimit?.();
}

export default notifyOutputLimit;
