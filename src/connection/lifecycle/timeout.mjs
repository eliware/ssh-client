function startConnectionLifecycleTimeout(timeout, onTimeout) {
  return setTimeout(onTimeout, timeout);
}

export default startConnectionLifecycleTimeout;
