import renderDirectory from "./directory.mjs";
import selectCommandSeparator from "./separator.mjs";

function buildDirectoryCommand(command, cwd, envFallback) {
  if (cwd === undefined) return command;
  return `${renderDirectory(cwd, envFallback)}${selectCommandSeparator(envFallback)}${command}`;
}

export default buildDirectoryCommand;
