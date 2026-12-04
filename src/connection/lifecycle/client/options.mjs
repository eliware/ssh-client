import ssh2 from "@eliware/ssh2";
import prepareConnectionSecurity from "../../options/prepare-connection-security.mjs";
import prepareConnectionSetup from "./setup-options.mjs";
import createClientConfig from "./options/config.mjs";
import selectClientClass from "./options/client-class.mjs";

const { Client } = ssh2;
async function prepareConnection(options = {}) {
  const ClientClass = selectClientClass(options, Client);
  const settings = prepareConnectionSetup({
    ...options,
    ClientClass,
  });
  const { connectTimeout } = settings;
  const security = await prepareConnectionSecurity(options, Client);
  return {
    options,
    ClientClass,
    connectTimeout,
    clientConfig: createClientConfig({ settings, security, connectTimeout }),
  };
}

export default prepareConnection;
