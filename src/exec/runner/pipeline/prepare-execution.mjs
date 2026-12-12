import SshError from "../../../errors/ssh-error.mjs";
import prepareExecution from "./options.mjs";

async function prepareExecutionWithCancellation(options) {
  if (options.signal?.aborted)
    throw new SshError("SSH operation cancelled", "SSH_CANCELLED", undefined, {
      operation: "exec",
      phase: "options",
    });
  let earlyAborted = false;
  const earlyAbort = () => {
    earlyAborted = true;
  };
  options.signal?.addEventListener("abort", earlyAbort, { once: true });
  try {
    const config = await prepareExecution(options);
    if (earlyAborted)
      throw new SshError("SSH operation cancelled", "SSH_CANCELLED", undefined, {
        operation: "exec",
        phase: "options",
      });
    return config;
  } finally {
    options.signal?.removeEventListener("abort", earlyAbort);
  }
}

export default prepareExecutionWithCancellation;
