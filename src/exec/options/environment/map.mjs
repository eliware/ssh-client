import SshError from "../../../errors/ssh-error.mjs";

function validateEnvironmentMap(env) {
  if (
    env !== undefined &&
    (!env ||
      typeof env !== "object" ||
      Array.isArray(env) ||
      !Object.entries(env).every(
        ([name, value]) =>
          /^[A-Za-z_][A-Za-z0-9_]*$/.test(name) &&
          (typeof value === "string" || typeof value === "number" || typeof value === "boolean"),
      ))
  )
    throw new SshError(
      "env must contain valid variable names and scalar values",
      "SSH_INVALID_OPTIONS",
    );
}

export default validateEnvironmentMap;
