import createCloseController from "./close/controller.mjs";
import observeReusableClientState from "./transport-state.mjs";
import createOperationQueue from "../../reusable/operation-queue.mjs";
import createReusableOperations from "../../reusable/operations.mjs";
import assembleReusableClientApi from "./api/assemble.mjs";

function createReusableClientApi(client, options) {
  const state = observeReusableClientState(client);
  const queue = createOperationQueue();
  const close = createCloseController(client, state, queue.drain);
  const operations = createReusableOperations({
    client,
    options,
    state,
    close,
    serialize: queue,
  });
  return assembleReusableClientApi(state, operations, close);
}

export default createReusableClientApi;
