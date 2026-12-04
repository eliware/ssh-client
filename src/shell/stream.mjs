import attachStreamCompletion from "./stream/attach-completion.mjs";
import attachStreamEvents from "./stream/events.mjs";
import configureShellStream from "./stream/configure.mjs";

function attachShellStream(stream, { onData = () => {}, onInput, onError = () => {} } = {}) {
  const closeStream = attachStreamCompletion(stream);
  attachStreamEvents(stream, { onData, onError });
  configureShellStream(stream, { onInput, closeStream });
  return stream;
}

export default attachShellStream;
