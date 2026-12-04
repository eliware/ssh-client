function createExecutionReadiness({ state, next, clearConnectionTimer }) {
  return () => {
    if (state.readyHandled || state.ended || state.transportClosed) return;
    state.readyHandled = true;
    clearConnectionTimer();
    next();
  };
}

export default createExecutionReadiness;
