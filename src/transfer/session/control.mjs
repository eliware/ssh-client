import createTransferCancelHandler from "./create-cancel-handler.mjs";
import normalizeTransferError from "./normalize-error.mjs";
import timeoutError from "./timeout-error.mjs";
import createTransferLifecycle from "./lifecycle.mjs";
import settleTransfer from "./settlement.mjs";
import closeSftp from "./cleanup.mjs";

function createTransferControl({ signal, timeout, operation, resolve, reject }) {
  let settled = false;
  let sftp;
  const lifecycle = createTransferLifecycle(signal, timeout);
  const cleanup = () => lifecycle.cleanup();
  const state = {
    get settled() {
      return settled;
    },
    set settled(value) {
      settled = value;
    },
  };
  const finish = (error, result) =>
    settleTransfer({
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
    });
  const cancel = createTransferCancelHandler(operation, finish);
  lifecycle.start(cancel, () => finish(timeoutError(operation)));
  return {
    finish,
    isSettled: () => settled,
    setSftp: (handle) => {
      sftp = handle;
    },
  };
}

export default createTransferControl;
