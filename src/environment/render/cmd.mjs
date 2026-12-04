import SshError from "../../errors.mjs";

function renderCmdEnvironment(command, entries) {
  if (entries.some(([, value]) => /[%!]/.test(String(value))))
    throw new SshError(
      "cmd environment values cannot contain expansion characters",
      "SSH_INVALID_OPTIONS",
    );
  return `${entries.map(([key, value]) => `set "${key}=${String(value).replaceAll('"', '""')}"`).join(" && ")} && ${command}`;
}

export default renderCmdEnvironment;
