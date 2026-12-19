function attachStderr(stderr, output, onError) {
  if (!stderr) return;
  stderr.on("data", (data) => output.add("stderr", data));
  stderr.on("error", onError);
}

export default attachStderr;
