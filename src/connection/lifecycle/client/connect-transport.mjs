function createTransportConnector(client, finish, onError) {
  let connecting = false;
  let connectionStarted = false;
  let readyReceived = false;
  return {
    isReady: () => readyReceived,
    ready() {
      readyReceived = true;
      if (connectionStarted && !connecting) finish();
    },
    connect(config) {
      connectionStarted = true;
      connecting = true;
      try {
        client.connect(config);
        connecting = false;
        if (readyReceived) finish();
      } catch (cause) {
        connecting = false;
        if (readyReceived) finish();
        else onError(cause);
      }
    },
  };
}

export default createTransportConnector;
