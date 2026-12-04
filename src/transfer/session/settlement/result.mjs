import selectTransferError from "./cleanup-error.mjs";

function finishTransferResult({
  operation,
  error,
  result,
  closeError,
  normalizeTransferError,
  resolve,
  reject,
}) {
  const finalError = selectTransferError(operation, error, closeError);
  if (!finalError) resolve(result);
  else reject(normalizeTransferError(operation, finalError));
}

export default finishTransferResult;
