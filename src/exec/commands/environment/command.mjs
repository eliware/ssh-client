import renderEnvironment from "../../../environment/render-environment.mjs";
import buildDirectoryCommand from "./directory-command.mjs";

function buildCommand(command, { cwd, env, envFallback }) {
  return renderEnvironment(buildDirectoryCommand(command, cwd, envFallback), env, envFallback);
}

export default buildCommand;
