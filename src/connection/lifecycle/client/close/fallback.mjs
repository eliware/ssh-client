import safelyDestroy from "../destroy-fallback.mjs";

function startCloseFallback(client, finish) {
  return setTimeout(() => {
    safelyDestroy(client);
    finish();
  }, 1000);
}

export default startCloseFallback;
