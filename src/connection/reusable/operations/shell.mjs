import openShell from "../../../shell.mjs";
import closeOnTransportFailure from "../failure-state.mjs";
import logRecord from "../../../logging/record.mjs";

function createShellHandler({ client, options, state, close, admit }) {
  return (shellOptions) =>
    admit(
      "shell",
      () =>
        openShell(
          client,
          shellOptions && typeof shellOptions === "object" ? shellOptions : {},
        ).then((session) => {
          session.completion?.catch((error) => {
            closeOnTransportFailure(state, error);
            const closing = close?.();
            closing?.catch(() => {});
          });
          return session;
        }),
      false,
      {},
      (_session, metadata) => logRecord(options.logger, "verbose", "SSH shell opened", metadata),
    );
}

export default createShellHandler;
