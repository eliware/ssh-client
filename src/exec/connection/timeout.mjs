function startConnectionTimeout(timeout, onTimeout) {
  return setTimeout(onTimeout, timeout);
}

export default startConnectionTimeout;
