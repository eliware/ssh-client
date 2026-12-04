import createStreamCompletion from "./completion.mjs";

function attachStreamCompletion(stream) {
  const closeStream = stream.close?.bind(stream);
  stream.completion = createStreamCompletion(stream, closeStream);
  return closeStream;
}

export default attachStreamCompletion;
