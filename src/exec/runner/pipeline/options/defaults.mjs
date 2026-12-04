function selectExecutionDefaults(options, defaultClient) {
  const {
    port = 22,
    username = process.env.USER || process.env.USERNAME,
    ClientClass = defaultClient,
    connectTimeout = 10000,
    commandTimeout: configuredCommandTimeout = 0,
    timeout,
    maxOutput = 1000000,
    pty = false,
    shell = false,
    keepAlive = false,
  } = options;
  return {
    port,
    username,
    ClientClass,
    connectTimeout,
    commandTimeout: timeout === undefined ? configuredCommandTimeout : timeout,
    maxOutput,
    pty,
    shell,
    keepAlive,
  };
}

export default selectExecutionDefaults;
