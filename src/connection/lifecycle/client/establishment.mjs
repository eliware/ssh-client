import attachEstablishmentListeners from "../establishment-listeners.mjs";
import startClientTimeout from "./timeout.mjs";
import createTransportConnector from "./connect-transport.mjs";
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
    const connector = createTransportConnector(client, finish, (cause) => handlers.error(cause));
    handlers = createReadinessHandlers(finish, connector.isReady);
    detach = attachEstablishmentListeners(client, {
      onReady: connector.ready,
      onError: handlers.error,
      onEnd: handlers.end,
      onClose: handlers.close,
    });
    if (settled) {
      detach();
      return;
    }
    timer = startClientTimeout(client, timeout, finish);
    connector.connect(config);
  });
}

export default startClientEstablishment;
