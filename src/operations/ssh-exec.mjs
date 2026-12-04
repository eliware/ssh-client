import sshExecImpl from "../exec/runner/pipeline/execute.mjs";
import execOperationMetadata from "../logging/exec-operation-metadata.mjs";
import logCommandResults from "../logging/command.mjs";
import runLoggedOperation from "../logging/run-logged-operation.mjs";

function sshExec(options = {}) {
  const logger = options?.logger;
  const metadata = execOperationMetadata(options);
  return runLoggedOperation(
    logger,
    metadata,
    () => sshExecImpl(options),
    (results) => logCommandResults(logger, metadata, results),
  );
}

export default sshExec;
