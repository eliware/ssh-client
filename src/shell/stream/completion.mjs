import attachShellStreamClose from "./completion/close.mjs";
import attachShellStreamError from "./completion/error.mjs";

export default function createStreamCompletion(stream, closeStream) {
  if (typeof stream.once !== "function") return Promise.resolve({ code: null });
  return new Promise((resolve, reject) => {
    let done = false;
    const complete = (result) => {
      if (done) return;
      done = true;
      resolve(result);
    };
    attachShellStreamClose(stream, complete);
    attachShellStreamError(
      stream,
      closeStream,
      () => done,
      () => (done = true),
      reject,
    );
  });
}
