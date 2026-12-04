export default function attachConnectionLifecycle(client, handlers) {
  const { onReady, onError, onEnd, onClose } = handlers;
  client.once("ready", onReady);
  if (typeof client.on === "function") client.on("error", onError);
  else client.once("error", onError);
  client.once("end", onEnd);
  client.once("close", onClose);
  return client;
}
