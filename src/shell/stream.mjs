import prepareStreamCompletion from "./stream/prepare-completion.mjs";
import attachStreamEvents from "./stream/events.mjs";
import attachStreamInput from "./stream/input.mjs";

function attachShellStream(stream, { onData = () => {}, onInput, onError = () => {} } = {}) {
  const wrapClose = prepareStreamCompletion(stream);
  attachStreamEvents(stream, { onData, onError });
  attachStreamInput(stream, onInput);
  wrapClose();
  return stream;
}

export default attachShellStream;
