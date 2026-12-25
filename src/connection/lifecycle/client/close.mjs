import attachCloseEvents from "./close/listeners.mjs";
import rejectConnectionCloseError from "./close/error.mjs";
import cleanupClose from "./close/cleanup.mjs";
import startCloseFallback from "./close/fallback.mjs";
import endClient from "./close/end.mjs";
import safelyDestroy from "./destroy-fallback.mjs";

function closeConnection(client, setState, drain = () => Promise.resolve()) {
  return new Promise((resolve, reject) => {
    setState("closing");
    let settled = false;
    let detachEvents = () => {};
    let fallback;
    const finish = (error) => {
      if (settled) return;
      settled = true;
      cleanupClose(fallback, detachEvents);
      setState("closed");
      if (error) rejectConnectionCloseError(reject, error);
      else resolve();
    };
    try {
      detachEvents = attachCloseEvents(client, finish);
    } catch (error) {
      detachEvents = () => {};
      safelyDestroy(client);
      finish(error);
      return;
    }
    if (settled) {
      detachEvents();
      return;
    }
    fallback = startCloseFallback(client, finish);
    Promise.resolve()
      .then(drain)
      .then(() => {
        if (settled) return;
        endClient(client, finish);
      })
      .catch((error) => {
        safelyDestroy(client);
        finish(error);
      });
  });
}

export default closeConnection;
