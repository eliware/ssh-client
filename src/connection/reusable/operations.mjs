import createOperationAdmission from "./operations/admission.mjs";
import createExecHandler from "./operations/exec.mjs";
import createShellHandler from "./operations/shell.mjs";
import createTransferHandlers from "./operations/transfer.mjs";

function createReusableOperations({ client, options, state, close, serialize }) {
  const admit = createOperationAdmission({ options, state, serialize });
  const context = { client, options, state, close, admit };
  return {
    exec: createExecHandler(context),
    shell: createShellHandler(context),
    ...createTransferHandlers(context),
  };
}

export default createReusableOperations;
