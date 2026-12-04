function cleanupShellStreamOnError(stream, closeStream) {
  try {
    closeStream?.();
    stream.end?.();
  } catch {}
}

export default cleanupShellStreamOnError;
