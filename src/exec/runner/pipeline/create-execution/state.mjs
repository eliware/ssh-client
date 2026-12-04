function createExecutionState() {
  return {
    results: [],
    ended: false,
    commandStarting: false,
    closeDeferred: false,
    transportClosed: false,
    settled: false,
    readyHandled: false,
  };
}

export default createExecutionState;
