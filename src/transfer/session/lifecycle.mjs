import attachTransferCancellation from "../options/cancellation.mjs";
import detachTransferCancellation from "./detach-cancellation.mjs";
import startTransferTimeout from "./timeout.mjs";

function createTransferLifecycle(signal, timeout) {
  let timer;
  let cancel;
  return {
    start(onCancel, onTimeout) {
      cancel = onCancel;
      attachTransferCancellation(signal, cancel);
      if (!signal?.aborted) timer = startTransferTimeout(timeout, onTimeout);
    },
    cleanup() {
      clearTimeout(timer);
      if (cancel) detachTransferCancellation(signal, cancel);
    },
  };
}

export default createTransferLifecycle;
