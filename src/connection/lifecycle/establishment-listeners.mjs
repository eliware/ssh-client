import attachConnectionLifecycle from "./events.mjs";
import detachConnectionLifecycle from "./detach-events.mjs";

function attachEstablishmentListeners(client, handlers) {
  attachConnectionLifecycle(client, handlers);
  let detached = false;
  return () => {
    if (detached) return;
    detached = true;
    detachConnectionLifecycle(client, handlers);
  };
}

export default attachEstablishmentListeners;
