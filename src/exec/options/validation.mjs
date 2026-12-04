import validateEnvironment from "./environment.mjs";
import validateCommands from "./validation/commands.mjs";
import validateExecutionLimits from "./validation/limits.mjs";

function validateOptions({
  host,
  port,
  commands,
  maxOutput,
  cwd,
  env,
  envFallback,
  connectTimeout,
  commandTimeout,
}) {
  validateCommands(host, commands);
  validateExecutionLimits({ port, maxOutput, connectTimeout, commandTimeout });
  validateEnvironment({ cwd, env, envFallback });
}

export default validateOptions;
