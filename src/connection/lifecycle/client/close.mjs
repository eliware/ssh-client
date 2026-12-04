import attachCloseEvents from "./close/listeners.mjs";
import safelyDestroy from "./destroy-fallback.mjs";
import createConnectionCloseError from "./close/error.mjs";
import startCloseFallback from "./close/fallback.mjs";

function closeConnection(client, setState) {
  return new Promise((resolve, reject) => {
    setState("closing");
    let settled = false;
    let detachEvents;
    let fallback;
    const finish = (error) => {
      if (settled) return;
      settled = true;
      clearTimeout(fallback);
      detachEvents();
      setState("closed");
      if (error) reject(createConnectionCloseError(error));
      else resolve();
    };
    detachEvents = attachCloseEvents(client, finish);
    fallback = startCloseFallback(client, finish);
    try {
      client.end();
    } catch {
      safelyDestroy(client);
      finish();
    }
  });
}

export default closeConnection;
