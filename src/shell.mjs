import validateShellOptions from "./shell/validate/options.mjs";
import createShellControl from "./shell/control.mjs";
import requestShell from "./shell/request.mjs";
import createShellSetupHandler from "./shell/stream/setup.mjs";

function openShell(
  client,
  { onData = () => {}, onInput, signal, timeout = 0, term, cols, rows } = {},
) {
  return new Promise((resolve, reject) => {
    try {
      validateShellOptions({ timeout, term, cols, rows });
    } catch (error) {
      return reject(error);
    }
    const control = createShellControl(client, signal, timeout, reject);
    if (!control.start()) return;
    const handlers = createShellSetupHandler({ onData, onInput, control, resolve, reject });
    const ptyOptions =
      term === undefined && cols === undefined && rows === undefined
        ? undefined
        : { term, cols, rows };
    requestShell(client, ptyOptions, handlers.onResult, handlers.onRequestError);
  });
}

export default openShell;
