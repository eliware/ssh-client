import SshError from "../../../../errors/ssh-error.mjs";
import createClient from "../../../../connection/transport/create-client.mjs";
import resolveClientClass from "../transport.mjs";

function createExecutionClient(ClientClass) {
  const client = createClient(resolveClientClass(ClientClass));
  if (typeof client.on !== "function" || typeof client.connect !== "function")
    throw new SshError(
      "SSH client does not provide the required transport interface",
      "SSH_CONNECTION",
    );
  return client;
}

export default createExecutionClient;
