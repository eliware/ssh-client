import closeOnTransportFailure from "../failure-state.mjs";
import unavailableOperation from "../unavailable.mjs";
import operationMetadata from "../../../logging/operation.mjs";
import runLoggedOperation from "../../../logging/run-logged-operation.mjs";

function createOperationAdmission({ options, state, serialize }) {
  return (operation, action, queued, details, onSuccess) => {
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
            : unavailableOperation(operation),
        onSuccess,
      );
    return queued && state.isOpen() ? serialize(invoke) : invoke();
  };
}

export default createOperationAdmission;
