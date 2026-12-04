import attachConnectionLifecycle from "../../connection/lifecycle/events.mjs";

function attachConnectionEvents(client, { onReady, onError, onClosed }) {
  return attachConnectionLifecycle(
    client,
    { onReady, onError, onEnd: onClosed, onClose: onClosed },
    { persistent: true },
  );
}

export default attachConnectionEvents;
