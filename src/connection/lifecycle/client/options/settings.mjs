import defaultConnectionPort from "../../../options/defaults.mjs";
import selectConnectionUsername from "../../../options/username.mjs";

function normalizeConnectionSettings(options) {
  return {
    host: options.host,
    port: defaultConnectionPort(options.port),
    username: selectConnectionUsername(options.username),
    passphrase: options.passphrase,
    password: options.password,
    agent: options.agent,
    knownHosts: options.knownHosts,
    ClientClass: options.ClientClass,
  };
}

export default normalizeConnectionSettings;
