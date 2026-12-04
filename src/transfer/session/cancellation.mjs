export default function attachTransferCancellation(signal, onCancel) {
  if (signal?.aborted) {
    onCancel();
    return;
  }
  signal?.addEventListener("abort", onCancel, { once: true });
}
