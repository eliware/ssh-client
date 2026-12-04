import createStreamCompletion from "./completion.mjs";
import wrapStreamClose from "./close.mjs";

export default function prepareStreamCompletion(stream) {
  const closeStream = stream.close?.bind(stream);
  stream.completion = createStreamCompletion(stream, closeStream);
  return wrapStreamClose(stream, closeStream);
}
