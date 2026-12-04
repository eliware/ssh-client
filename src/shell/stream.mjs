import createStreamCompletion from "./stream/completion.mjs";
import wrapStreamClose from "./stream/close.mjs";
import attachStreamEvents from "./stream/events.mjs";
import attachStreamInput from "./stream/input.mjs";

function attachShellStream(stream, { onData = () => {}, onInput, onError = () => {} } = {}) {
  const closeStream = stream.close?.bind(stream);
  stream.completion = createStreamCompletion(stream, closeStream);
  const wrapClose = wrapStreamClose(stream, closeStream);
  attachStreamEvents(stream, { onData, onError });
  attachStreamInput(stream, onInput);
  wrapClose();
  return stream;
}

export default attachShellStream;
