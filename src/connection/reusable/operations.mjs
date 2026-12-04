import closeOnTransportFailure from "./failure-state.mjs";
import unavailableOperation from "./unavailable.mjs";
import operationMetadata from "../../logging/operation.mjs";
import runLoggedOperation from "../../logging/run-logged-operation.mjs";
import createExecHandler from "./operations/exec.mjs";
import createShellHandler from "./operations/shell.mjs";
import createTransferHandlers from "./operations/transfer.mjs";

function createReusableOperations({ client, options, state, close, serialize }) {
  const unavailable = unavailableOperation;
  const admit = (operation, action, queued, details, onSuccess) => {
    const metadata = operationMetadata(operation, options, details);
    const invoke = () =>
      runLoggedOperation(
        options.logger,
        metadata,
        () =>
          state.isOpen()
            ? Promise.resolve()
                .then(action)
                .catch((error) => {
                  closeOnTransportFailure(state, error);
                  throw error;
                })
            : unavailable(operation),
        onSuccess,
      );
    return queued && state.isOpen() ? serialize(invoke) : invoke();
  };
  const context = { client, options, state, close, admit };
  return {
    exec: createExecHandler(context),
    shell: createShellHandler(context),
    ...createTransferHandlers(context),
  };
}

export default createReusableOperations;
