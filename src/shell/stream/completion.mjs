import completeShellStreamOnClose from "./close-completion.mjs";
import rejectShellStreamError from "./error/completion.mjs";
export default function createStreamCompletion(stream, closeStream) {
  if (typeof stream.once !== "function") return Promise.resolve({ code: null });
  return new Promise((resolve, reject) => {
    let done = false;
    const complete = (result) => {
      if (done) return;
      done = true;
      resolve(result);
    };
    completeShellStreamOnClose(stream, complete);
    stream.once("error", (error) => {
      rejectShellStreamError(
        error,
        stream,
        closeStream,
        () => done,
        () => {
          done = true;
        },
        reject,
      );
    });
  });
}
