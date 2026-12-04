import attachShellStream from "../stream.mjs";
import completeShellSetup from "../completion.mjs";
import createShellStreamErrorHandler from "./error/handler.mjs";

function createShellSetupHandler({ onData, onInput, control, resolve, reject }) {
  let settled = false;
  const onResult = (error, stream) => {
    if (settled || control.isSettled()) {
      stream?.close?.();
      return;
    }
    return completeShellSetup({
      error,
      stream,
      settled: () => settled,
      stop: control.stop,
      attach: (value) =>
        attachShellStream(value, {
          onData,
          onInput,
          onError: createShellStreamErrorHandler({
            isSettled: () => settled,
            settle: () => {
              settled = true;
            },
            reject,
          }),
        }),
      resolve: (value) => {
        settled = true;
        control.settle();
        resolve(value);
      },
      reject: (cause) => {
        settled = true;
        reject(cause);
      },
      rejectAttach: (cause) => {
        settled = true;
        stream?.close?.();
        control.settle();
        reject(cause);
      },
    });
  };
  const onRequestError = (error) => {
    settled = true;
    control.stop();
    reject(error);
  };
  return { onResult, onRequestError };
}

export default createShellSetupHandler;
