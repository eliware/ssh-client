import safelyDestroy from "../destroy-fallback.mjs";

function endClient(client, finish) {
  try {
    client.end();
  } catch (error) {
    safelyDestroy(client);
    finish(error);
    try {
      client.on?.("error", () => {});
    } catch {}
  }
}

export default endClient;
