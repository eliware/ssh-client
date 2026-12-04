import validateEnvironmentMap from "./environment/map.mjs";
import validateShellSettings from "./environment/shell-settings.mjs";

function validateEnvironment({ cwd, env, envFallback }) {
  validateEnvironmentMap(env);
  validateShellSettings(cwd, envFallback);
}

export default validateEnvironment;
