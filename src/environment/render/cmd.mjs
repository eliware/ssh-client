import validateCmdEnvironment from "./cmd-validation.mjs";

function renderCmdEnvironment(command, entries) {
  validateCmdEnvironment(entries);
  return `${entries.map(([key, value]) => `set "${key}=${String(value).replaceAll('"', '""')}"`).join(" && ")} && ${command}`;
}

export default renderCmdEnvironment;
