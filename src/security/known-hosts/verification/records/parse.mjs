import validateMarkedRecord from "./marked.mjs";
import validateOrdinaryRecord from "./ordinary.mjs";

function validateRecordFields({ fields, marker, marked }, utils) {
  return marked
    ? validateMarkedRecord(fields, marker, utils)
    : validateOrdinaryRecord(fields, utils);
}

export default validateRecordFields;
