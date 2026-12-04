export default function detachTransferCancellation(signal, onCancel) {
  signal?.removeEventListener("abort", onCancel);
}
