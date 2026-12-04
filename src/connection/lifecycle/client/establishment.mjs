import attachEstablishmentListeners from "../establishment-listeners.mjs";
import startClientTimeout from "./timeout.mjs";
import createReadinessHandlers from "./readiness.mjs";

function startClientEstablishment(client, config, timeout) {
  return new Promise((resolve, reject) => {
    let settled = false;
    let timer;
    let handlers;
    let detach = () => {};
    const finish = (cause) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      detach();
      if (cause) reject(cause);
      else resolve(client);
    };
    handlers = createReadinessHandlers(client, finish);
    detach = attachEstablishmentListeners(client, {
      onReady: handlers.ready,
      onError: handlers.error,
      onEnd: handlers.end,
      onClose: handlers.close,
    });
    if (settled) {
      detach();
      return;
    }
    timer = startClientTimeout(client, timeout, finish);
    handlers.connect(config);
  });
}

export default startClientEstablishment;
