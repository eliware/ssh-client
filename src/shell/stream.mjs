import createStreamCompletion from "./stream/completion.mjs";
import attachStreamEvents from "./stream/events.mjs";
import configureShellStream from "./stream/configure.mjs";

function attachShellStream(stream, { onData = () => {}, onInput, onError = () => {} } = {}) {
  const closeStream = stream.close?.bind(stream);
  stream.completion = createStreamCompletion(stream, closeStream);
  attachStreamEvents(stream, { onData, onError });
  configureShellStream(stream, { onInput, closeStream });
  return stream;
}

export default attachShellStream;
