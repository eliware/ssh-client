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
  cleanup();
  const finish = (closeError) =>
    finishTransferResult({
      operation,
      error,
      result,
      closeError,
      normalizeTransferError,
      resolve,
      reject,
    });
  const closeResult = closeSftp(sftp);
  dispatchTransferCloseResult(closeResult, finish);
  return true;
}

export default settleTransfer;
