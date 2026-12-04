function createClientConfig({ settings, security, connectTimeout }) {
  const { host, port, username, passphrase, password, agent, knownHosts } = settings;
  return {
    host,
    port,
    username,
    privateKey: security.key,
    passphrase,
    password,
    agent,
    hostVerifier: security.verifier,
    knownHosts,
    readyTimeout: connectTimeout,
    authTimeout: connectTimeout,
  };
}

export default createClientConfig;
