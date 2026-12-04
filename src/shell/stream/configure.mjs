import wrapStreamClose from "./close.mjs";
import attachStreamInput from "./input.mjs";

function configureShellStream(stream, { onInput, closeStream } = {}) {
  const wrapClose = wrapStreamClose(stream, closeStream);
  attachStreamInput(stream, onInput);
  wrapClose();
}

export default configureShellStream;
