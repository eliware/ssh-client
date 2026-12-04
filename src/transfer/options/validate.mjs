import SshError from "../../errors.mjs";
import validateTransferOperation from "./operation.mjs";
import validateTransferTimeout from "./timeout.mjs";

function validateTransferOptions(config, operation, fields) {
  if (
    !config ||
    typeof config !== "object" ||
    Array.isArray(config) ||
    fields.some((field) => typeof config[field] !== "string" || !config[field])
  )
    throw new SshError(
      `${operation} requires an options object with localPath and remotePath`,
      "SSH_INVALID_OPTIONS",
      undefined,
      { operation, phase: "options" },
    );
  validateTransferOperation(config, operation);
  validateTransferTimeout(config, operation);
}

export default validateTransferOptions;
