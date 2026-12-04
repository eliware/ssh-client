import SshError from "../../../errors/ssh-error.mjs";
import cleanupShellStreamOnError from "./cleanup.mjs";

function rejectShellStreamError(error, stream, closeStream, reject) {
  cleanupShellStreamOnError(stream, closeStream);
  reject(
    new SshError(`SSH shell error: ${error.message || String(error)}`, "SSH_SHELL", error, {
      operation: "shell",
      phase: "stream",
    }),
  );
}

export default rejectShellStreamError;
