export default function operationMetadata(operation, options = {}, details = {}) {
  return {
    operation,
    ...(typeof options?.host === "string" ? { host: options.host } : {}),
    port: options?.port ?? 22,
    ...details,
  };
}
