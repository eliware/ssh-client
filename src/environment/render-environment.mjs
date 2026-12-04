import renderCmdEnvironment from "./render/cmd.mjs";
import renderPosixEnvironment from "./render/posix.mjs";
import renderPowerShellEnvironment from "./render/powershell.mjs";

function renderEnvironment(command, env, mode) {
  if (!env) return command;
  const entries = Object.entries(env);
  if (!mode) return command;
  if (entries.length === 0) return command;
  if (mode === "posix") return renderPosixEnvironment(command, entries);
  if (mode === "powershell") return renderPowerShellEnvironment(command, entries);
  if (mode === "cmd") return renderCmdEnvironment(command, entries);
  return command;
}

export default renderEnvironment;
