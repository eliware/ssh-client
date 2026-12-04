import SshError from "../../../errors/ssh-error.mjs";

function validateTransferFields(config, operation, fields) {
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
}

export default validateTransferFields;
