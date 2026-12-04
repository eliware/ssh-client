import SshError from "../../../errors/ssh-error.mjs";
import cleanupShellStreamOnError from "./cleanup.mjs";

function rejectShellStreamError(error, stream, closeStream, isSettled, settle, reject) {
  if (isSettled()) return;
  settle();
  cleanupShellStreamOnError(stream, closeStream);
  reject(
    new SshError(`SSH shell error: ${error.message || String(error)}`, "SSH_SHELL", error, {
      operation: "shell",
      phase: "stream",
    }),
  );
}

export default rejectShellStreamError;
