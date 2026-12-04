import cancellationError from "./cancellation-error.mjs";

function createTransferCancelHandler(operation, finish) {
  return () => finish(cancellationError(operation));
}

export default createTransferCancelHandler;
