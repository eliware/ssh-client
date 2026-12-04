import validateTransferOperation from "./operation.mjs";
import validateTransferTimeout from "./timeout.mjs";
import validateTransferFields from "./validate/fields.mjs";

function validateTransferOptions(config, operation, fields) {
  validateTransferFields(config, operation, fields);
  validateTransferOperation(config, operation);
  validateTransferTimeout(config, operation);
}

export default validateTransferOptions;
