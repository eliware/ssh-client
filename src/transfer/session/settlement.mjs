import claimTransferSettlement from "./state.mjs";
import finishTransferResult from "./settlement/result.mjs";
import dispatchTransferCloseResult from "./settlement/close-result.mjs";

function settleTransfer({
  state,
  cleanup,
  sftp,
  operation,
  error,
  result,
  closeSftp,
  normalizeTransferError,
  resolve,
  reject,
}) {
  if (!claimTransferSettlement(state)) return false;
  let cleanupError;
  try {
    cleanup();
  } catch (cause) {
    cleanupError = cause;
  }
  const finish = (closeError) =>
    finishTransferResult({
      operation,
      error,
      result,
      closeError: cleanupError || closeError,
      normalizeTransferError,
      resolve,
      reject,
    });
  let closeResult;
  try {
    closeResult = closeSftp(sftp);
  } catch (cause) {
    finish(cause);
    return true;
  }
  dispatchTransferCloseResult(closeResult, finish);
  return true;
}

export default settleTransfer;
