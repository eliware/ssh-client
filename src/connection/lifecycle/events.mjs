import detachConnectionLifecycle from "./detach-events.mjs";

function attachConnectionLifecycle(client, handlers, { persistent = false } = {}) {
  const { onReady, onError, onEnd, onClose } = handlers;
  const add = persistent ? client.on.bind(client) : client.once.bind(client);
  try {
    add("ready", onReady);
    if (typeof client.on === "function") client.on("error", onError);
    else client.once("error", onError);
    add("end", onEnd);
    add("close", onClose);
  } catch (error) {
    detachConnectionLifecycle(client, handlers);
    throw error;
  }
  if (persistent) return () => detachConnectionLifecycle(client, handlers);
  return client;
}

export default attachConnectionLifecycle;
