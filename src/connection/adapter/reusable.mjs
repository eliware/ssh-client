import createClientEventAdapter from "./event-adapter.mjs";
import createClientOperationAdapter from "./operation-adapter.mjs";

function createReusableClientAdapter(client) {
  return {
    ...createClientEventAdapter(client),
    ...createClientOperationAdapter(client),
  };
}

export default createReusableClientAdapter;
