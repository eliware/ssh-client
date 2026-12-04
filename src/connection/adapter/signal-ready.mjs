function signalReady(client) {
  client.emit?.("ready");
}

export default signalReady;
