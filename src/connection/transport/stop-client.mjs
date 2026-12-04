import destroyFallback from "./destroy-fallback.mjs";

function stopClient(client) {
  try {
    client.end();
  } catch {
    destroyFallback(client);
  }
}

export default stopClient;
