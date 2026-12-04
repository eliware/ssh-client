import signalReady from "./signal-ready.mjs";

function createClientReadyAdapter(client) {
  return {
    connect() {
      signalReady(client);
    },
  };
}

export default createClientReadyAdapter;
