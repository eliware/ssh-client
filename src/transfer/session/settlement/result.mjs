import createCleanupError from "../cleanup-error.mjs";

function finishTransferResult({
  operation,
  error,
  result,
  closeError,
  normalizeTransferError,
  resolve,
  reject,
}) {
  const finalError = !error && closeError ? createCleanupError(operation, closeError) : error;
  if (!finalError) resolve(result);
  else reject(normalizeTransferError(operation, finalError));
}

export default finishTransferResult;
