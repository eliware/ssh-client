import rejectShellStreamError from "./error/completion.mjs";
export default function createStreamCompletion(stream, closeStream) {
  if (typeof stream.once !== "function") return Promise.resolve({ code: null });
  return new Promise((resolve, reject) => {
    let done = false;
    let endFallback;
    const complete = (result) => {
      if (done) return;
      done = true;
      clearImmediate(endFallback);
      resolve(result);
    };
    stream.once("close", (code, signal) => complete({ code: code ?? null, signal }));
    stream.once("end", () => {
      endFallback = setImmediate(() => complete({ code: null }));
    });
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
