export default function detachConnectionLifecycle(client, handlers) {
  try {
    client?.removeListener?.("ready", handlers.onReady);
    client?.removeListener?.("error", handlers.onError);
    client?.removeListener?.("end", handlers.onEnd);
    client?.removeListener?.("close", handlers.onClose);
  } catch {
    // Listener cleanup can fail when a transport omits this method.
  }
}
