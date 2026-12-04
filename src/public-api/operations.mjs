import connectImpl from "../connection/lifecycle/client/connect.mjs";
import operationMetadata from "../logging/operation.mjs";
import runLoggedOperation from "../logging/run-logged-operation.mjs";
import singleTransfer from "../operations/single-transfer.mjs";
import sshExec from "../operations/ssh-exec.mjs";

function createPublicOperations() {
  function connect(options = {}) {
    const logger = options?.logger;
    const metadata = operationMetadata("connect", options);
    return runLoggedOperation(logger, metadata, () => connectImpl(options));
  }

  function upload(options = {}) {
    return singleTransfer("upload", options);
  }

  function download(options = {}) {
    return singleTransfer("download", options);
  }

  return { sshExec, connect, upload, download };
}

export default createPublicOperations;
