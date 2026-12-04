import validateConnectionOptions from "../../options/validate.mjs";
import defaultConnectionTimeout from "../../options/default-timeout.mjs";

function prepareConnectionSetup(options) {
  const connectTimeout = defaultConnectionTimeout(options.connectTimeout);
  const settings = {
    host: options.host,
    port: options.port ?? 22,
    username: options.username || process.env.USER || process.env.USERNAME,
    passphrase: options.passphrase,
    password: options.password,
    agent: options.agent,
    knownHosts: options.knownHosts,
    ClientClass: options.ClientClass,
  };
  validateConnectionOptions({ ...options, ...settings, connectTimeout }, connectTimeout);
  return { ...settings, connectTimeout };
}

export default prepareConnectionSetup;
