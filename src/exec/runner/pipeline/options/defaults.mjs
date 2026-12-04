import selectConnectionUsername from "../../../../connection/options/username.mjs";

function selectExecutionDefaults(options, defaultClient) {
  const {
    port = 22,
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
    username: selectConnectionUsername(options.username),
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
