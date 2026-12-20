import SshError from "../../../errors/ssh-error.mjs";

function attachExecutionCancellation(signal, finish) {
  const abort = () =>
    finish(
      new SshError("SSH operation cancelled", "SSH_CANCELLED", undefined, {
        operation: "exec",
        phase: "queue",
      }),
    );
  signal?.addEventListener("abort", abort, { once: true });
  return abort;
}

export default attachExecutionCancellation;
