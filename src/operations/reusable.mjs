import sshExec from "../exec/runner/pipeline/execute.mjs";
import createReusableClientAdapter from "../connection/adapter/reusable.mjs";

export default function reusableExec(client, options, commands, operationOptions = {}) {
  const { signal, timeout, cwd, env, envFallback, pty, maxOutput, commandTimeout } =
    operationOptions;
  const perCall = Object.fromEntries(
    Object.entries({
      signal,
      timeout,
      cwd,
      env,
      envFallback,
      pty,
      maxOutput,
      commandTimeout,
    }).filter(([, value]) => value !== undefined),
  );
  return sshExec({
    ...options,
    ...perCall,
    commands,
    ClientClass: class extends Object {
      constructor() {
        super();
        return createReusableClientAdapter(client);
      }
    },
    keepAlive: true,
  });
}
