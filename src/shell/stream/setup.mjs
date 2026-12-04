import attachShellStream from "../stream.mjs";
import completeShellSetup from "../completion.mjs";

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
          onError: (cause) => {
            if (!settled) {
              settled = true;
              reject(cause);
            }
          },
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
