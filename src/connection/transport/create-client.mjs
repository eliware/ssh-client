import SshError from "../../errors/ssh-error.mjs";

export default function createClient(ClientClass) {
  try {
    return new ClientClass();
  } catch (cause) {
    throw new SshError(
      `SSH connection error: ${cause?.message || String(cause)}`,
      "SSH_CONNECTION",
      cause,
    );
  }
}
