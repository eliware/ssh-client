import ssh2 from "@eliware/ssh2";
import SshError from "../../../errors.mjs";
import prepareExecutionSecurity from "../../options/security.mjs";
import validateOptions from "../../options/validation.mjs";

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
  validateOptions({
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
  const security = await prepareExecutionSecurity(options, Client);
  if (signal?.aborted)
    throw new SshError("SSH operation cancelled", "SSH_CANCELLED", undefined, {
      operation: "exec",
      phase: "options",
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
