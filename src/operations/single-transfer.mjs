import connectImpl from "../connection/lifecycle/client/connect.mjs";
import operationMetadata from "../logging/operation.mjs";
import runLoggedOperation from "../logging/run-logged-operation.mjs";

function singleTransfer(operation, options, connect = connectImpl) {
  const config = options ?? {};
  const { logger, ...connectionOptions } = config;
  const metadata = operationMetadata(operation, config);
  return runLoggedOperation(logger, metadata, async () => {
    const connection = await connect(connectionOptions);
    try {
      return await connection[operation](config);
    } finally {
      await connection.close();
    }
  });
}

export default singleTransfer;
