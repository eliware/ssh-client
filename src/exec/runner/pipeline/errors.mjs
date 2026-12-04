import SshError from "../../../errors/ssh-error.mjs";

export default function createPipelineError(type, error) {
  if (type === "command")
    return new SshError(`SSH exec error: ${error.message}`, "SSH_EXEC", error);
  const message = error.message || String(error);
  const phase = type === "stderr" ? "stderr" : "channel";
  const prefix = type === "stderr" ? "SSH exec stderr error" : "SSH exec error";
  return new SshError(`${prefix}: ${message}`, "SSH_EXEC", error, { operation: "exec", phase });
}
