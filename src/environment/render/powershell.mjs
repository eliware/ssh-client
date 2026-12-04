import quotePowerShell from "../quote/powershell.mjs";

function renderPowerShellEnvironment(command, entries) {
  return `${entries.map(([key, value]) => `$env:${key}=${quotePowerShell(value)}`).join("; ")}; ${command}`;
}

export default renderPowerShellEnvironment;
