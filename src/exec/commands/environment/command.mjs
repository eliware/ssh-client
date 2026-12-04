import renderEnvironment from "../../../environment/render-environment.mjs";
import quoteShell from "../../../environment/quote/shell.mjs";

function buildCommand(command, { cwd, env, envFallback }) {
  const separator = envFallback === "powershell" ? "; " : " && ";
  const directory =
    cwd === undefined
      ? ""
      : `${envFallback === "powershell" ? "Set-Location" : envFallback === "cmd" ? "cd /d" : "cd"} ${quoteShell(cwd, envFallback || "posix")}`;
  return renderEnvironment(
    cwd !== undefined ? `${directory}${separator}${command}` : command,
    env,
    envFallback,
  );
}

export default buildCommand;
