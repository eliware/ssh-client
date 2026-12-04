export default function detachConnectionLifecycle(client, handlers) {
  for (const [event, listener] of [
    ["ready", handlers.onReady],
    ["error", handlers.onError],
    ["end", handlers.onEnd],
    ["close", handlers.onClose],
  ]) {
    try {
      client?.removeListener?.(event, listener);
    } catch {
      // Listener cleanup can fail when a transport omits this method.
    }
  }
}
