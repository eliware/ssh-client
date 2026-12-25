import rejectShellStreamError from "../error/completion.mjs";

function attachShellStreamError(stream, closeStream, isSettled, settle, reject) {
  stream.once("error", (error) =>
    rejectShellStreamError(error, stream, closeStream, isSettled, settle, reject),
  );
}

export default attachShellStreamError;
