import safelyDestroy from "../destroy-fallback.mjs";

function attachCloseEvents(client, finish) {
  const onClose = () => finish();
  const onEnd = () => {
    safelyDestroy(client);
    finish();
  };
  const onError = (error) => {
    safelyDestroy(client);
    finish(error);
  };
  const listeners = [
    ["close", onClose],
    ["end", onEnd],
    ["error", onError],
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
