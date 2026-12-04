import destroyFallback from "../../../connection/transport/destroy-fallback.mjs";

function safelyDestroy(client) {
  destroyFallback(client);
}

export default safelyDestroy;
