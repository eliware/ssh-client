import cleanupShellStreamOnError from "./cleanup.mjs";
import normalizeShellStreamError from "./normalize.mjs";

function rejectShellStreamError(error, stream, closeStream, isSettled, settle, reject) {
  if (isSettled()) return;
  settle();
  cleanupShellStreamOnError(stream, closeStream);
  reject(normalizeShellStreamError(error));
}

export default rejectShellStreamError;
