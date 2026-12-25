import safelyDestroy from "../destroy-fallback.mjs";

function createCloseEventHandlers(client, finish) {
  return {
    close: () => finish(),
    end: () => {
      safelyDestroy(client);
      finish();
    },
    error: (error) => {
      safelyDestroy(client);
      finish(error);
    },
  };
}

export default createCloseEventHandlers;
