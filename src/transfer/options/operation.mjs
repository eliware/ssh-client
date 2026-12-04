import validateUploadMode from "./validate/upload-mode.mjs";

function validateTransferOperation(config, operation) {
  if (operation === "upload") validateUploadMode(config);
}

export default validateTransferOperation;
