function completeShellStreamOnClose(stream, complete) {
  stream.once("close", (code, signal) => complete({ code: code ?? null, signal }));
}

export default completeShellStreamOnClose;
