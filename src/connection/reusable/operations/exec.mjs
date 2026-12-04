import reusableExec from "../../../operations/reusable.mjs";
import logCommandResults from "../../../logging/command.mjs";

function createExecHandler({ client, options, admit }) {
  return (commands, callOptions = {}) =>
    admit(
      "exec",
      () => reusableExec(client, options, commands, callOptions),
      true,
      { commandCount: Array.isArray(commands) ? commands.length : undefined },
      (results, metadata) => logCommandResults(options.logger, metadata, results),
    );
}

export default createExecHandler;
