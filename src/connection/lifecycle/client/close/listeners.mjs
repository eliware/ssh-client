import createCloseEventHandlers from "./event-handlers.mjs";

function attachCloseEvents(client, finish) {
  const handlers = createCloseEventHandlers(client, finish);
  const listeners = [
    ["close", handlers.close],
    ["end", handlers.end],
    ["error", handlers.error],
  ];
  const detach = () => {
    for (const [event, listener] of listeners) {
      try {
        client.removeListener?.(event, listener);
      } catch {}
    }
  };
  try {
    for (const [event, listener] of listeners) client.once(event, listener);
  } catch (error) {
    detach();
    throw error;
  }
  return detach;
}

export default attachCloseEvents;
