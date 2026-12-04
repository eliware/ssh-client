import createCleanupError from "../cleanup-error.mjs";

function selectTransferError(operation, error, closeError) {
  if (error) return error;
  if (closeError) return createCleanupError(operation, closeError);
  return undefined;
}

export default selectTransferError;
