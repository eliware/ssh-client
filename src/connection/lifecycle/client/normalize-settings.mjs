import defaultConnectionPort from "../../options/defaults.mjs";

function normalizeConnectionSettings(options) {
  return {
    host: options.host,
    port: defaultConnectionPort(options.port),
    username: options.username || process.env.USER || process.env.USERNAME,
    passphrase: options.passphrase,
    password: options.password,
    agent: options.agent,
    knownHosts: options.knownHosts,
    ClientClass: options.ClientClass,
  };
}

export default normalizeConnectionSettings;
