import renderEnvironment from "../../../environment/render-environment.mjs";
import renderDirectory from "./directory.mjs";
import selectCommandSeparator from "./separator.mjs";

function buildCommand(command, { cwd, env, envFallback }) {
  const separator = selectCommandSeparator(envFallback);
  const directory = renderDirectory(cwd, envFallback);
  return renderEnvironment(
    cwd !== undefined ? `${directory}${separator}${command}` : command,
    env,
    envFallback,
  );
}

export default buildCommand;
