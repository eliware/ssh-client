import ssh2 from "@eliware/ssh2";
import prepareExecutionOptions from "./options/prepare.mjs";

const { Client } = ssh2;
async function prepareExecution(options) {
  const {
    host,
    port = 22,
    username = process.env.USER || process.env.USERNAME,
    commands,
    ClientClass = Client,
    knownHosts,
    connectTimeout = 10000,
    commandTimeout: configuredCommandTimeout = 0,
    timeout,
    signal,
    maxOutput = 1000000,
    cwd,
    env,
    envFallback,
    pty = false,
    shell = false,
    keepAlive = false,
  } = options;
  const commandTimeout = timeout === undefined ? configuredCommandTimeout : timeout;
  const security = await prepareExecutionOptions(options, Client, {
    host,
    port,
    commands,
    maxOutput,
    cwd,
    connectTimeout,
    commandTimeout,
    env,
    envFallback,
    shell,
  });
  return {
    host,
    port,
    username,
    commands,
    ClientClass,
    ...security,
    knownHosts,
    connectTimeout,
    commandTimeout,
    signal,
    maxOutput,
    cwd,
    env,
    envFallback,
    pty,
    keepAlive,
  };
}

export default prepareExecution;
