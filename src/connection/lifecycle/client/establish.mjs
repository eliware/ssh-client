import stopClient from "../../../connection/transport/stop-client.mjs";
import validateClientTransport from "../../../connection/transport/validate-client.mjs";
import createClient from "../../../connection/transport/create-client.mjs";
import startClientEstablishment from "./establishment.mjs";

function establishClient(ClientClass, config, timeout) {
  const client = createClient(ClientClass);
  try {
    validateClientTransport(client);
  } catch (cause) {
    stopClient(client);
    return Promise.reject(cause);
  }
  return startClientEstablishment(client, config, timeout);
}

export default establishClient;
