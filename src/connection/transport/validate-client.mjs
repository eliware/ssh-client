import SshError from "../../errors/ssh-error.mjs";

function validateClientTransport(client) {
  if (typeof client.once !== "function" || typeof client.connect !== "function")
    throw new SshError(
      "SSH client does not provide the required transport interface",
      "SSH_CONNECTION",
    );
}

export default validateClientTransport;
