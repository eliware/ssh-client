import attachStderr from "./stderr.mjs";

function attachChannel(stream, { output, onClose, onError, onStderrError }) {
  let exitCode;
  let exitSignal;
  stream.on?.("exit", (code, signal) => {
    exitCode = code;
    exitSignal = signal;
  });
  stream.on?.("close", onClose);
  stream.on?.("data", (data) => output.add("stdout", data));
  stream.on?.("error", onError);
  attachStderr(stream.stderr, output, onStderrError);
  return {
    get exitCode() {
      return exitCode;
    },
    get exitSignal() {
      return exitSignal;
    },
  };
}

export default attachChannel;
