import ssh2 from "@eliware/ssh2";
import selectExecutionDefaults from "./options/defaults.mjs";
import prepareExecutionOptions from "./options/prepare.mjs";

const { Client } = ssh2;
async function prepareExecution(options) {
  const {
    port,
    username,
    ClientClass,
    connectTimeout,
    commandTimeout,
    maxOutput,
    pty,
    shell,
    keepAlive,
  } = selectExecutionDefaults(options, Client);
  const { host, commands, knownHosts, signal, cwd, env, envFallback } = options;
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
