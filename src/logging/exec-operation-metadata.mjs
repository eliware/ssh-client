import operationMetadata from "./operation.mjs";

export default function execOperationMetadata(options = {}) {
  const details = Array.isArray(options?.commands) ? { commandCount: options.commands.length } : {};
  return operationMetadata("exec", options, details);
}
