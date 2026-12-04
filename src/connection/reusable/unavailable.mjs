import SshError from "../../errors/ssh-error.mjs";

function unavailableOperation(operation) {
  return Promise.reject(
    new SshError("connection is not open", "SSH_CONNECTION", undefined, {
      operation,
      phase: "state",
    }),
  );
}

export default unavailableOperation;
