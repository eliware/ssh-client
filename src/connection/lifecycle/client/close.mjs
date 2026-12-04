import attachCloseEvents from "./close/listeners.mjs";
import createConnectionCloseError from "./close/error.mjs";
import startCloseFallback from "./close/fallback.mjs";
import endClient from "./close/end.mjs";
import safelyDestroy from "./destroy-fallback.mjs";

function closeConnection(client, setState, drain = () => Promise.resolve()) {
  return new Promise((resolve, reject) => {
    setState("closing");
    let settled = false;
    let detachEvents;
    let fallback;
    const finish = (error) => {
      if (settled) return;
      settled = true;
      clearTimeout(fallback);
      if (error) safelyDestroy(client);
      detachEvents();
      setState("closed");
      if (error) reject(createConnectionCloseError(error));
      else resolve();
    };
    try {
      detachEvents = attachCloseEvents(client, finish);
    } catch (error) {
      detachEvents = () => {};
      finish(error);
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
        finish(error);
      });
  });
}

export default closeConnection;
