import readCertificateOptionFields from "./option-fields.mjs";

function validateCertificateOptions(critical, extensions) {
  for (const [field, label] of [
    [critical, "options"],
    [extensions, "extensions"],
  ]) {
    readCertificateOptionFields(field);
    if (field.length) throw new Error(`unsupported host certificate ${label}`);
  }
}

export default validateCertificateOptions;
