import safelyDestroy from "../destroy-fallback.mjs";

function endClient(client, finish) {
  try {
    client.end();
  } catch {
    safelyDestroy(client);
    finish();
  }
}

export default endClient;
