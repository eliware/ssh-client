import quoteShell from "../../../environment/quote/shell.mjs";

function renderDirectory(cwd, envFallback) {
  if (cwd === undefined) return "";
  const changeDirectory =
    envFallback === "powershell" ? "Set-Location" : envFallback === "cmd" ? "cd /d" : "cd";
  return `${changeDirectory} ${quoteShell(cwd, envFallback || "posix")}`;
}

export default renderDirectory;
