import safelyDestroy from "../destroy-fallback.mjs";

function endClient(client, finish) {
  try {
    client.end();
  } catch {
    safelyDestroy(client);
    finish();
    try {
      client.on?.("error", () => {});
    } catch {}
  }
}

export default endClient;
